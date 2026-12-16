// Pointer + keyboard input. Clicks land on either panel; the reticle is
// mirrored, so keyboard players aim at both pictures at once.
import { W, H } from './config.js';
import { G } from './state.js';

function toScene(cv, ev) {
  const r = cv.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(W, (ev.clientX - r.left) / r.width * W)),
    y: Math.max(0, Math.min(H, (ev.clientY - r.top) / r.height * H)),
  };
}
export function attachPanels(cvA, cvB, onPick) {
  [[cvA, 0], [cvB, 1]].forEach(([cv, panel]) => {
    cv.addEventListener('pointermove', ev => {
      const p = toScene(cv, ev);
      G.mouse = { panel, x: p.x, y: p.y, inside: true };
    });
    cv.addEventListener('pointerleave', () => { G.mouse.inside = false; });
    cv.addEventListener('pointerdown', ev => {
      const p = toScene(cv, ev);
      G.mouse = { panel, x: p.x, y: p.y, inside: true };
      onPick(p.x, p.y, panel);
    });
  });
}
export function attachKeys(actions) {
  const held = new Set();
  addEventListener('keydown', ev => {
    const k = ev.key.toLowerCase();
    if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
    if (ev.repeat) { held.add(k); return; }
    held.add(k);
    if (k === 'h') actions.hint();
    else if (k === 'z') actions.loupe();
    else if (k === 'b') actions.blink(true);
    else if (k === 'p' || k === 'escape') actions.pause();
    else if (k === 'r') actions.restart();
    else if (k === 'm') actions.mute();
    else if (k === '?') actions.help();
    else if (k === 'enter' || k === ' ') {
      if (G.reticle.active) actions.pick(G.reticle.x, G.reticle.y, 0);
    }
  });
  addEventListener('keyup', ev => {
    const k = ev.key.toLowerCase();
    held.delete(k);
    if (k === 'b') actions.blink(false);
  });
  // smooth reticle movement, polled by the main loop
  return function pollReticle(dt) {
    let dx = 0, dy = 0;
    if (held.has('arrowleft') || held.has('a')) dx -= 1;
    if (held.has('arrowright') || held.has('d')) dx += 1;
    if (held.has('arrowup') || held.has('w')) dy -= 1;
    if (held.has('arrowdown') || held.has('s')) dy += 1;
    if (dx || dy) {
      G.reticle.active = true;
      const sp = 300 * dt / Math.hypot(dx, dy);
      G.reticle.x = Math.max(8, Math.min(W - 8, G.reticle.x + dx * sp));
      G.reticle.y = Math.max(8, Math.min(H - 8, G.reticle.y + dy * sp));
    }
  };
}
