// Second Glance — boot, overlays (menu / win / lose / help), main loop.
import { MODES, SCORE } from './config.js';
import { SCENES } from './scenes.js';
import { G, scene, modeDef, left, startScene, pick, applyFind,
         applyMistake, useHint, recordWin, fmtTime } from './state.js';
import { drawPanel, updateHud, noteFound, invalidateBitmaps } from './render.js';
import { attachPanels, attachKeys } from './input.js';
import { sfx } from './audio.js';
import { applyShot } from './shots.js';

const $ = id => document.getElementById(id);
const cvA = $('cvA'), cvB = $('cvB'), overlay = $('overlay');
let overlayOpen = false;

function toast(msg) { G.toast = msg; }
function start(idx, mode) {
  startScene(idx, mode);
  invalidateBitmaps();
  overlay.classList.add('hidden'); overlayOpen = false;
  toast(`Find ${scene().diffs.length} differences in ${scene().name}. Click either picture.`);
  updateHud();
}
function onPick(x, y, panel) {
  if (!G.playing || G.paused || G.over || overlayOpen) return;
  const hit = pick(x, y);
  if (hit === 'already') { toast('Already in your field notes — keep looking.'); return; }
  if (hit) {
    const pts = applyFind(hit);
    noteFound(hit.id);
    sfx.find(G.streak - 1);
    toast(`✓ ${cap(hit.label)}  (+${pts})`);
    if (left() === 0) finishWin(false);
  } else {
    applyMistake(x, y, panel);
    sfx.mistake();
    toast(modeDef().seconds
      ? `✗ Nothing there. −60 pts, −5 seconds.`
      : `✗ Nothing there. −60 pts.`);
    if (modeDef().seconds && G.timeLeft <= 0) finishLose();
  }
  updateHud();
}
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

function finishWin(staged) {
  G.over = true; G.won = true; G.playing = false;
  const stars = recordWin();
  if (!staged) sfx.win();
  showSheet(`
    <h2>✦ Scene complete! ✦</h2>
    <div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
    <p><strong>${scene().name}</strong> — every difference found in ${fmtTime(G.elapsed)}
       (${MODES[G.mode].name}) · Score <strong>${G.score.toLocaleString('en-US')}</strong> ·
       mistakes ${G.mistakes} · hints ${G.hintsUsed} · best streak ×${G.bestStreak}</p>
    <h3>What was hiding</h3>
    <ul class="win-list">${scene().diffs.map(df => `<li>✓ ${cap(df.label)}</li>`).join('')}</ul>
    <div class="row">
      ${G.sceneIdx < SCENES.length - 1
        ? `<button class="big" data-act="next">Next scene →</button>` : ''}
      <button class="big" data-act="replay">↺ Replay</button>
      <button class="big" data-act="menu">☰ All scenes</button>
    </div>`);
}
function finishLose() {
  G.over = true; G.won = false; G.playing = false;
  sfx.lose();
  const missed = scene().diffs.filter(df => !G.found.has(df.id));
  showSheet(`
    <h2>⏱ Out of time</h2>
    <p><strong>${scene().name}</strong> kept ${missed.length} secret${missed.length === 1 ? '' : 's'}.
       Score <strong>${G.score.toLocaleString('en-US')}</strong> · found ${G.found.size}/${scene().diffs.length}</p>
    <h3>Still hiding</h3>
    <ul class="win-list">${missed.map(df => `<li>○ ${cap(df.label)}</li>`).join('')}</ul>
    <div class="row">
      <button class="big" data-act="replay">↺ Try again</button>
      <button class="big" data-act="relaxed">Relaxed mode</button>
      <button class="big" data-act="menu">☰ All scenes</button>
    </div>`);
}
function showMenu() {
  overlayOpen = true;
  const cards = SCENES.map((s, i) => {
    const locked = i >= G.save.unlocked;
    const best = G.save.best[s.id];
    return `<button class="scene-card ${locked ? 'locked' : ''}" data-scene="${i}" ${locked ? 'disabled' : ''}>
      <span class="nm">${locked ? '🔒 ' : ''}${s.name}</span>
      <span class="meta">${s.diffs.length} differences · ${s.sub}</span>
      <span class="st">${best ? '★'.repeat(best.stars) + '☆'.repeat(3 - best.stars) : '☆☆☆'}</span>
      <span class="meta">${best ? 'best ' + best.score.toLocaleString('en-US') : locked ? 'finish the scene before' : 'not played yet'}</span>
    </button>`;
  }).join('');
  const modes = Object.values(MODES).map(m =>
    `<button data-mode="${m.id}" class="${G.mode === m.id ? 'sel' : ''}">${m.name}<br><small>${m.blurb}</small></button>`).join('');
  showSheet(`
    <h2>◉ Second Glance</h2>
    <p>Seven picture pairs, <strong>${SCENES.reduce((n, s) => n + s.diffs.length, 0)} differences</strong>.
       Two pictures that <em>almost</em> agree — trust your second glance.</p>
    <div class="mode-row">${modes}</div>
    <div class="scene-grid">${cards}</div>
    <p><small>Click either picture · H hint · Z loupe · hold B to blink-compare · arrows + Enter</small></p>`, true);
  overlay.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
    G.mode = b.dataset.mode; sfx.click(); showMenu();
  });
  overlay.querySelectorAll('[data-scene]').forEach(b => b.onclick = () => {
    sfx.click(); start(+b.dataset.scene, G.mode);
  });
}
function showHelp() {
  showSheet(`
    <h2>How to play</h2>
    <p>Each scene is painted twice. The twin hides a handful of changes —
       a colour swapped, an object gone, something that was never there.
       Click the spot on <strong>either</strong> picture to ring it on both.</p>
    <div class="keys">
      <div>🖱 <strong>Click / tap</strong> — mark a difference (+${SCORE.find}, streaks pay more)</div>
      <div>✗ <strong>Wrong click</strong> — ${SCORE.mistake} pts${' '}and −${SCORE.mistakeSeconds}s in timed modes</div>
      <div>💡 <strong>H</strong> — hint ring (${SCORE.hint} pts, ${SCORE.maxHints} per scene)</div>
      <div>🔍 <strong>Z</strong> — 2× loupe that mirrors across both panels</div>
      <div>◐ <strong>Hold B</strong> — blink-compare: flash the original over the twin</div>
      <div>⌨ <strong>Arrows / WASD + Enter</strong> — keyboard reticle</div>
      <div>⏸ <strong>P</strong> pause · <strong>R</strong> restart · <strong>M</strong> mute</div>
    </div>
    <div class="row"><button class="big" data-act="close">Back to the pictures</button></div>`, true);
}
function showSheet(html, keepPlaying = false) {
  overlay.innerHTML = `<div class="sheet">${html}</div>`;
  overlay.classList.remove('hidden');
  overlayOpen = true;
  if (!keepPlaying) { /* win/lose already stopped play */ }
  overlay.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
    const act = b.dataset.act; sfx.click();
    if (act === 'next') start(G.sceneIdx + 1, G.mode);
    else if (act === 'replay') start(G.sceneIdx, G.mode);
    else if (act === 'relaxed') start(G.sceneIdx, 'relaxed');
    else if (act === 'menu') showMenu();
    else if (act === 'close') { overlay.classList.add('hidden'); overlayOpen = false; }
  });
}

const actions = {
  pick: onPick,
  hint() {
    if (!G.playing || G.paused || G.over || overlayOpen) return;
    const df = useHint(performance.now());
    if (df) { sfx.hint(); toast(`💡 Look near the pulsing ring… (${SCORE.hint} pts)`); }
    else toast(G.hintsUsed >= SCORE.maxHints ? 'No hints left this scene.' : 'Hint is recharging…');
    updateHud();
  },
  loupe() { G.loupe = !G.loupe; sfx.click(); updateHud(); },
  blink(on) {
    if (G.blink === on) return;
    G.blink = on; invalidateBitmaps(); updateHud();
  },
  pause() {
    if (overlayOpen && !G.over) { overlay.classList.add('hidden'); overlayOpen = false; return; }
    if (!G.playing || G.over) return;
    G.paused = !G.paused; sfx.click();
    toast(G.paused ? 'Paused. The pictures will wait.' : 'Back to it.');
    updateHud();
  },
  restart() { if (!overlayOpen || G.over) start(G.sceneIdx, G.mode); },
  mute() {
    const m = sfx.toggleMute();
    $('btnMute').innerHTML = m ? '♪ Muted <kbd>M</kbd>' : '♪ Sound <kbd>M</kbd>';
    toast(m ? 'Sound off.' : 'Sound on.');
    updateHud();
  },
  help() { if (!overlayOpen) showHelp(); },
};
$('btnMenu').onclick = () => { sfx.click(); showMenu(); };
$('btnHint').onclick = actions.hint;
$('btnLoupe').onclick = actions.loupe;
$('btnPause').onclick = actions.pause;
$('btnRestart').onclick = actions.restart;
$('btnMute').onclick = actions.mute;
$('btnHelp').onclick = actions.help;
const blinkBtn = $('btnBlink');
blinkBtn.addEventListener('pointerdown', () => actions.blink(true));
addEventListener('pointerup', () => actions.blink(false));

document.querySelectorAll('#modeSeg button').forEach(b =>
  b.onclick = () => { sfx.click(); start(G.sceneIdx, b.dataset.seg); });
attachPanels(cvA, cvB, onPick);
const pollReticle = attachKeys(actions);

// boot: staged screenshot state, or straight into scene one
const staged = applyShot({ start, showMenu, finishWin });
if (!staged) start(Math.min(G.save.unlocked - 1, SCENES.length - 1), G.mode);
updateHud();

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  pollReticle(dt);
  if (G.playing && !G.paused && !G.over && !overlayOpen) {
    G.elapsed += dt;
    if (modeDef().seconds) {
      G.timeLeft -= dt;
      const sec = Math.ceil(G.timeLeft);
      if (sec <= 10 && sec !== G.lastTickSec && sec > 0) { G.lastTickSec = sec; sfx.tick(); }
      if (G.timeLeft <= 0) { G.timeLeft = 0; finishLose(); }
    }
    updateHud();
  }
  drawPanel(cvA, 0, now, dt);
  drawPanel(cvB, 1, now, dt);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
