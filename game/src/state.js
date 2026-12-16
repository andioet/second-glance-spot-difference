// Game state, persistence (best scores / stars / unlocks), scoring rules.
import { MODES, SCORE, SAVE_KEY } from './config.js';
import { SCENES } from './scenes.js';

export function loadSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(SAVE_KEY) || '{}');
    return { unlocked: Math.max(1, raw.unlocked | 0), best: raw.best || {}, mode: MODES[raw.mode] ? raw.mode : 'classic' };
  } catch { return { unlocked: 1, best: {}, mode: 'classic' }; }
}
export function persist(save) {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* private mode */ }
}

export const G = {
  save: loadSave(),
  sceneIdx: 0, mode: 'classic',
  found: new Set(), score: 0, streak: 0, bestStreak: 0,
  mistakes: 0, hintsUsed: 0, hintReadyAt: 0, hintMark: null,
  timeLeft: 0, elapsed: 0, lastTickSec: -1,
  playing: false, paused: false, over: false, won: false,
  loupe: false, blink: false,
  mouse: { panel: 0, x: 264, y: 198, inside: false },
  reticle: { x: 264, y: 198, active: false },
  particles: [], badMarks: [], shakeUntil: 0, shakePanel: 0,
  toast: '', startedAt: 0,
};
G.mode = G.save.mode;
export const scene = () => SCENES[G.sceneIdx];
export const modeDef = () => MODES[G.mode];
export const left = () => scene().diffs.length - G.found.size;

export function startScene(idx, mode = G.mode) {
  G.sceneIdx = Math.max(0, Math.min(SCENES.length - 1, idx));
  G.mode = MODES[mode] ? mode : 'classic';
  G.save.mode = G.mode; persist(G.save);
  G.found = new Set(); G.score = 0; G.streak = 0; G.bestStreak = 0;
  G.mistakes = 0; G.hintsUsed = 0; G.hintMark = null; G.hintReadyAt = 0;
  G.timeLeft = modeDef().seconds; G.elapsed = 0; G.lastTickSec = -1;
  G.playing = true; G.paused = false; G.over = false; G.won = false;
  G.particles = []; G.badMarks = []; G.blink = false;
  G.startedAt = performance.now();
  return scene();
}

// Returns the diff hit at (x,y), 'already', or null.
export function pick(x, y) {
  let best = null, bestDist = Infinity;
  for (const df of scene().diffs) {
    const dist = Math.hypot(x - df.x, y - df.y);
    if (dist <= Math.max(df.r, 26) && dist < bestDist) { best = df; bestDist = dist; }
  }
  if (!best) return null;
  return G.found.has(best.id) ? 'already' : best;
}

export function applyFind(df) {
  G.found.add(df.id);
  G.streak++; G.bestStreak = Math.max(G.bestStreak, G.streak);
  const pts = (SCORE.find + SCORE.streakStep * (G.streak - 1)) * modeDef().points;
  G.score += pts;
  burst(df.x, df.y);
  return pts;
}
export function applyMistake(x, y, panel) {
  G.mistakes++; G.streak = 0;
  G.score = Math.max(0, G.score + SCORE.mistake);
  if (modeDef().seconds) G.timeLeft = Math.max(0, G.timeLeft - SCORE.mistakeSeconds);
  G.badMarks.push({ x, y, panel, until: performance.now() + 650 });
  G.shakeUntil = performance.now() + 320; G.shakePanel = panel;
}
export function useHint(now) {
  if (G.hintsUsed >= SCORE.maxHints || now < G.hintReadyAt) return null;
  const rest = scene().diffs.filter(df => !G.found.has(df.id));
  if (!rest.length) return null;
  const df = rest[(Math.random() * rest.length) | 0];
  G.hintsUsed++; G.hintReadyAt = now + SCORE.hintCooldownMs;
  G.score = Math.max(0, G.score + SCORE.hint);
  G.hintMark = { x: df.x, y: df.y, r: Math.max(df.r, 34), until: now + 2400 };
  return df;
}
export function burst(x, y) {
  const cols = ['#19c37d', '#ffd94d', '#ff8fab', '#7ec8f7', '#ffffff'];
  for (let i = 0; i < 26; i++) {
    const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 130;
    G.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 46,
      life: 0, ttl: .55 + Math.random() * .5, r: 2 + Math.random() * 3.4,
      col: cols[i % cols.length] });
  }
}
export function starsFor() {
  let stars = 1;
  if (G.mistakes <= 3 && G.hintsUsed <= 1) stars = 2;
  if (G.mistakes === 0 && G.hintsUsed === 0) stars = 3;
  if (modeDef().seconds && G.timeLeft < modeDef().seconds * 0.12 && stars === 3) stars = 2;
  return stars;
}
export function recordWin() {
  const stars = starsFor(), id = scene().id;
  const prev = G.save.best[id] || { score: 0, stars: 0 };
  G.save.best[id] = { score: Math.max(prev.score, G.score), stars: Math.max(prev.stars, stars) };
  G.save.unlocked = Math.min(SCENES.length, Math.max(G.save.unlocked, G.sceneIdx + 2));
  persist(G.save);
  return stars;
}
export const fmtTime = s => {
  s = Math.max(0, Math.ceil(s));
  return `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`;
};
