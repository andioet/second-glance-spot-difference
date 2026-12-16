// Canvas rendering: cached scene bitmaps + live overlays (rings, loupe,
// reticle, particles, hint pulse, mistake crosses) and the HUD.
import { W, H, PALETTE, MODES, SCORE } from './config.js';
import { drawScene, twinIds } from './scenes.js';
import { G, scene, modeDef, left, fmtTime } from './state.js';

const bitmaps = { key: '', a: null, b: null };
function bitmap(which) {
  const key = `${scene().id}|${G.blink ? 'blink' : 'twin'}`;
  if (bitmaps.key !== key) {
    bitmaps.key = key;
    for (const [name, ids] of [['a', new Set()], ['b', G.blink ? new Set() : twinIds(scene())]]) {
      const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
      drawScene(cv.getContext('2d'), scene(), ids);
      bitmaps[name] = cv;
    }
  }
  return bitmaps[which];
}
export function invalidateBitmaps() { bitmaps.key = ''; }

function ring(c, x, y, r, now, foundAt) {
  const pop = foundAt ? Math.min(1, (now - foundAt) / 260) : 1;
  const rr = r * (0.6 + 0.4 * pop) + Math.sin(now / 420 + x) * 1.2;
  c.lineWidth = 5; c.strokeStyle = 'rgba(255,255,255,.92)';
  c.beginPath(); c.arc(x, y, rr + 2.5, 0, Math.PI * 2); c.stroke();
  c.lineWidth = 3.6; c.strokeStyle = PALETTE.ring;
  c.beginPath(); c.arc(x, y, rr, 0, Math.PI * 2); c.stroke();
  c.fillStyle = PALETTE.ring;
  c.beginPath(); c.arc(x, y - rr, 4.6, 0, Math.PI * 2); c.fill();
}
const foundAt = new Map();
export function noteFound(id) { foundAt.set(id, performance.now()); }

export function drawPanel(cv, panel, now, dt) {
  const c = cv.getContext('2d');
  const bmp = bitmap(panel === 0 ? 'a' : 'b');
  c.clearRect(0, 0, W, H);
  let dx = 0;
  if (now < G.shakeUntil && G.shakePanel === panel)
    dx = Math.sin((G.shakeUntil - now) / 28) * 5;
  c.drawImage(bmp, dx, 0);
  // found rings on BOTH panels
  for (const df of scene().diffs)
    if (G.found.has(df.id)) ring(c, df.x + dx, df.y, Math.max(24, df.r * 0.82), now, foundAt.get(df.id));
  // hint pulse
  if (G.hintMark && now < G.hintMark.until) {
    const t = (G.hintMark.until - now) / 2400;
    const rr = G.hintMark.r * (1 + 0.22 * Math.sin(now / 130));
    c.lineWidth = 4; c.strokeStyle = PALETTE.hint; c.globalAlpha = Math.min(1, t * 2);
    c.setLineDash([9, 7]); c.lineDashOffset = -now / 24;
    c.beginPath(); c.arc(G.hintMark.x + dx, G.hintMark.y, rr, 0, Math.PI * 2); c.stroke();
    c.setLineDash([]); c.globalAlpha = 1;
  }
  // mistake crosses (only on the panel clicked)
  G.badMarks = G.badMarks.filter(m => now < m.until);
  for (const m of G.badMarks) {
    if (m.panel !== panel) continue;
    const s = 15, a = Math.min(1, (m.until - now) / 300);
    c.strokeStyle = PALETTE.bad; c.lineWidth = 6; c.lineCap = 'round'; c.globalAlpha = a;
    c.beginPath();
    c.moveTo(m.x - s, m.y - s); c.lineTo(m.x + s, m.y + s);
    c.moveTo(m.x + s, m.y - s); c.lineTo(m.x - s, m.y + s);
    c.stroke(); c.globalAlpha = 1;
  }
  // keyboard reticle, mirrored
  if (G.reticle.active && G.playing && !G.over) {
    const { x, y } = G.reticle;
    c.strokeStyle = PALETTE.reticle; c.lineWidth = 2.6;
    c.beginPath(); c.arc(x + dx, y, 17, 0, Math.PI * 2); c.stroke();
    c.beginPath();
    c.moveTo(x - 25 + dx, y); c.lineTo(x - 9 + dx, y);
    c.moveTo(x + 9 + dx, y); c.lineTo(x + 25 + dx, y);
    c.moveTo(x + dx, y - 25); c.lineTo(x + dx, y - 9);
    c.moveTo(x + dx, y + 9); c.lineTo(x + dx, y + 25);
    c.stroke();
    c.fillStyle = PALETTE.reticle;
    c.beginPath(); c.arc(x + dx, y, 2.6, 0, Math.PI * 2); c.fill();
  }
  // 2x loupe following the mouse, mirrored on both panels
  if (G.loupe && G.mouse.inside && G.playing && !G.over) {
    const { x, y } = G.mouse, R = 74;
    c.save();
    c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.clip();
    c.drawImage(bmp, x - R / 2, y - R / 2, R, R, x - R, y - R, R * 2, R * 2);
    c.restore();
    c.lineWidth = 4; c.strokeStyle = '#2b2118';
    c.beginPath(); c.arc(x, y, R, 0, Math.PI * 2); c.stroke();
    c.lineWidth = 2; c.strokeStyle = PALETTE.hint;
    c.beginPath(); c.arc(x, y, R - 4, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = '#2b2118'; c.lineWidth = 8; c.lineCap = 'round';
    c.beginPath();
    c.moveTo(x + R * .72, y + R * .72); c.lineTo(x + R * .72 + 26, y + R * .72 + 26);
    c.stroke();
  }
  // particles (drawn on both panels so a find celebrates twice)
  if (panel === 0) {
    for (const p of G.particles) {
      p.life += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
    }
    G.particles = G.particles.filter(p => p.life < p.ttl);
  }
  for (const p of G.particles) {
    c.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
    c.fillStyle = p.col;
    c.beginPath(); c.arc(p.x + dx, p.y, p.r, 0, Math.PI * 2); c.fill();
  }
  c.globalAlpha = 1;
  if (G.paused) {
    c.fillStyle = 'rgba(30,20,12,.55)'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#ffe9bd'; c.font = 'bold 40px Georgia, serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('❚❚  PAUSED', W / 2, H / 2);
  }
}

const $ = id => document.getElementById(id);
export function updateHud() {
  $('sceneKicker').textContent = `Scene ${G.sceneIdx + 1} of 7 · ${scene().sub}`;
  $('sceneName').textContent = scene().name;
  $('leftNum').textContent = left();
  $('score').textContent = G.score.toLocaleString('en-US');
  $('streak').textContent = '×' + G.streak;
  const timed = modeDef().seconds > 0;
  $('clockLabel').textContent = timed ? 'TIME LEFT' : 'TIME';
  $('clock').textContent = timed ? fmtTime(G.timeLeft) : fmtTime(G.elapsed);
  const bar = $('timerBar');
  bar.style.width = timed ? `${Math.max(0, G.timeLeft / modeDef().seconds * 100)}%` : '100%';
  bar.classList.toggle('low', timed && G.timeLeft <= 20);
  $('modeLine').textContent = `${MODES[G.mode].name} · ${MODES[G.mode].blurb}`;
  $('toast').textContent = G.toast;
  const list = $('foundList');
  const sig = scene().id + '|' + [...G.found].sort().join(',');
  if (list.dataset.sig !== sig) {
    list.dataset.sig = sig;
    list.innerHTML = scene().diffs.map(df =>
      `<li class="${G.found.has(df.id) ? 'done' : ''}">${G.found.has(df.id) ? df.label : '· · ·'}</li>`).join('');
  }
  const hintBtn = $('btnHint');
  const hintsLeft = SCORE.maxHints - G.hintsUsed;
  hintBtn.innerHTML = `💡 Hint (${hintsLeft}) <kbd>H</kbd>`;
  hintBtn.classList.toggle('on', !!G.hintMark && performance.now() < G.hintMark.until);
  $('btnLoupe').classList.toggle('on', G.loupe);
  $('btnBlink').classList.toggle('on', G.blink);
  const pips = $('pips');
  const psig = scene().id + G.found.size;
  if (pips.dataset.sig !== psig) {
    pips.dataset.sig = psig;
    pips.innerHTML = scene().diffs.map((df, i) =>
      `<i class="${i < G.found.size ? 'on' : ''}"></i>`).join('');
    $('pipText').textContent = `${G.found.size} of ${scene().diffs.length} found · best streak ×${G.bestStreak}`;
  }
  document.querySelectorAll('#modeSeg button').forEach(b =>
    b.classList.toggle('sel', b.dataset.seg === G.mode));
}
