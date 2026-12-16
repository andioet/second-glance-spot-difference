// Tiny vector-painting kit shared by every scene. All drawing is plain
// canvas 2D — no images, no fonts beyond the system stack, no network.
import { W, H } from './config.js';

export const TAU = Math.PI * 2;
// Deterministic pseudo-random from a seed, so both panels (and every
// reload) paint identical scenery. Only the listed differences may vary.
export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function sky(c, stops) {
  const g = c.createLinearGradient(0, 0, 0, H);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
export function rect(c, x, y, w, h, col) { c.fillStyle = col; c.fillRect(x, y, w, h); }
export function rrect(c, x, y, w, h, r, col) {
  c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function circ(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
}
export function ell(c, x, y, rx, ry, col, rot = 0) {
  c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, TAU); c.fill();
}
export function poly(c, pts, col) {
  c.fillStyle = col; c.beginPath();
  pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
  c.closePath(); c.fill();
}
export function line(c, x1, y1, x2, y2, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function arc(c, x, y, r, a1, a2, col, w = 2) {
  c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round';
  c.beginPath(); c.arc(x, y, r, a1, a2); c.stroke();
}
export function text(c, s, x, y, size, col, align = 'center', weight = 'bold') {
  c.fillStyle = col; c.textAlign = align; c.textBaseline = 'middle';
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.fillText(s, x, y);
}
export function cloud(c, x, y, s, col = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 34 * s, 15 * s, col); ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, col);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, col); ell(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, col);
}
export function sun(c, x, y, r, col = '#ffd94d') {
  circ(c, x, y, r * 1.55, 'rgba(255,217,77,.25)');
  circ(c, x, y, r * 1.2, 'rgba(255,217,77,.35)');
  circ(c, x, y, r, col);
}
export function bird(c, x, y, s, col = '#33404f') {
  arc(c, x - 7 * s, y, 7 * s, Math.PI * 1.15, Math.PI * 1.95, col, 2 * s);
  arc(c, x + 7 * s, y, 7 * s, Math.PI * 1.05, Math.PI * 1.85, col, 2 * s);
}
export function pine(c, x, y, s, col = '#1e5c46', snow = null) {
  rect(c, x - 3 * s, y - 14 * s, 6 * s, 16 * s, '#5b3a22');
  for (let i = 0; i < 3; i++) {
    const w = (34 - i * 8) * s, top = y - (86 - i * 24) * s;
    poly(c, [[x - w / 2, top + 34 * s], [x + w / 2, top + 34 * s], [x, top]], col);
    if (snow) poly(c, [[x - w / 4, top + 17 * s], [x + w / 4, top + 17 * s], [x, top]], snow);
  }
}
export function leafTree(c, x, y, s, col = '#3d8b4f', trunk = '#6b4426') {
  rect(c, x - 4 * s, y - 46 * s, 8 * s, 48 * s, trunk);
  line(c, x, y - 40 * s, x - 20 * s, y - 62 * s, trunk, 5 * s);
  line(c, x, y - 44 * s, x + 22 * s, y - 66 * s, trunk, 5 * s);
  circ(c, x, y - 78 * s, 34 * s, col); circ(c, x - 28 * s, y - 58 * s, 24 * s, col);
  circ(c, x + 28 * s, y - 58 * s, 25 * s, col); circ(c, x, y - 100 * s, 24 * s, col);
}
export function star(c, x, y, r, col) {
  c.fillStyle = col; c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fill();
}
export function flower(c, x, y, s, petal, core = '#ffd94d') {
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * TAU;
    circ(c, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 4.2 * s, petal);
  }
  circ(c, x, y, 3.4 * s, core);
}
export function windowPane(c, x, y, w, h, lit, frame = '#f3ead8') {
  rect(c, x - 2, y - 2, w + 4, h + 4, frame);
  rect(c, x, y, w, h, lit ? '#ffd873' : '#9fc6d8');
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 2);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 2);
  if (!lit) poly(c, [[x + 2, y + h - 2], [x + w * .45, y + 2], [x + w * .7, y + 2], [x + w * .3, y + h - 2]], 'rgba(255,255,255,.35)');
}
export function speckle(c, seed, n, x0, y0, x1, y1, cols, rMax = 2.4) {
  const r = rng(seed);
  for (let i = 0; i < n; i++)
    circ(c, x0 + r() * (x1 - x0), y0 + r() * (y1 - y0), 0.8 + r() * rMax, cols[(r() * cols.length) | 0]);
}
export function vignette(c, col = 'rgba(30,18,8,.18)') {
  const g = c.createRadialGradient(W / 2, H / 2, H * .42, W / 2, H / 2, H * .95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, col);
  c.fillStyle = g; c.fillRect(0, 0, W, H);
}
