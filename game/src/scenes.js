// The seven hand-painted scenes. Each draw(c, d) paints one panel;
// d('some-id') is true only on the twin, where that difference applies.
// Coordinates live in the 528x396 panel space from config.js.
import { W, H } from './config.js';
import * as A from './art.js';
const { rect, rrect, circ, ell, poly, line, arc, text, cloud, sun, bird,
        pine, leafTree, star, flower, windowPane, speckle, vignette, rng } = A;

/* ---------------------------------------------------------------- canal */
function drawCanal(c, d) {
  A.sky(c, [[0, '#8fd0ee'], [.55, '#cdeef7'], [1, '#fdf3d8']]);
  sun(c, 472, 46, 24);
  cloud(c, 92, 46, 1); cloud(c, 300, 34, .8); cloud(c, 430, 86, .65);
  bird(c, 150, 78, 1); bird(c, 196, 62, .8);
  if (!d('bird')) bird(c, 118, 44, 1.1, '#22303e');
  // canal houses
  const houses = [
    [4, 92, '#8a4b3a'], [76, 70, '#5d4a6b'], [148, 104, '#a35d33'], [220, 78, '#43655e'],
    [292, 96, '#7a3b4d'], [364, 72, '#54683c'], [436, 100, '#93502e']];
  houses.forEach(([x, top, col], i) => {
    const w = 68, base = 246;
    rect(c, x, top, w, base - top, col);
    // gable styles rotate: stepped / pointed / bell
    const roofCol = (i === 2 && d('roof')) ? '#2e7d8c' : '#3c2f33';
    if (i % 3 === 0) { rect(c, x + 6, top - 12, w - 12, 12, roofCol); rect(c, x + 18, top - 24, w - 36, 12, roofCol); }
    else if (i % 3 === 1) poly(c, [[x - 2, top], [x + w + 2, top], [x + w / 2, top - 30]], roofCol);
    else { ell(c, x + w / 2, top, w / 2, 20, roofCol); rect(c, x + w / 2 - 4, top - 26, 8, 14, roofCol); }
    for (let f = 0; f < 3; f++) for (let k = 0; k < 2; k++) {
      const wx = x + 10 + k * 32, wy = top + 16 + f * 44;
      if (wy + 30 > base - 34) continue;
      const lit = (i === 3 && f === 1 && k === 0) ? d('window') : (i + f + k) % 5 === 0;
      windowPane(c, wx, wy, 18, 28, lit);
    }
    rrect(c, x + 24, base - 36, 20, 36, 8, '#2e2226');       // door
    circ(c, x + 39, base - 18, 2.2, '#ffd94d');
  });
  // café sign + flower boxes
  rrect(c, 356, 196, 84, 24, 4, '#20312b');
  text(c, d('sign') ? 'BAR' : 'CAFÉ', 398, 209, 17, '#ffd873');
  for (const fx of [238, 310, 452]) {
    rect(c, fx, 206, 34, 8, '#5b3a22');
    for (let i = 0; i < 4; i++)
      flower(c, fx + 6 + i * 8, 202, .8, fx === 310 && d('flowers') ? '#7ec8f7' : '#e85d75');
  }
  // quay, trees, lamps
  rect(c, 0, 246, W, 34, '#9c8a76'); rect(c, 0, 246, W, 5, '#b7a48d');
  speckle(c, 11, 90, 0, 252, W, 278, ['rgba(0,0,0,.14)', 'rgba(255,255,255,.2)'], 1.6);
  leafTree(c, 40, 262, .72); leafTree(c, 500, 262, .66, '#4c9a58');
  if (d('apples')) for (const [ax, ay] of [[24, 196], [52, 188], [40, 214], [60, 206], [18, 216]])
    circ(c, ax, ay, 4.5, '#e03a24');
  for (const lx of [128, 478]) {
    line(c, lx, 262, lx, 206, '#26313a', 4);
    const on = lx === 478 ? d('lamp') : false;
    if (on) circ(c, lx, 198, 20, 'rgba(255,214,90,.45)');
    circ(c, lx, 198, 7, on ? '#ffd94d' : '#e8f2f2');
    poly(c, [[lx - 9, 194], [lx + 9, 194], [lx, 182]], '#26313a');
  }
  // bridge right
  poly(c, [[430, 282], [528, 282], [528, 262], [470, 252], [430, 262]], '#7d6a55');
  arc(c, 486, 284, 26, Math.PI, 0, '#5d4d3c', 7);
  for (let i = 0; i < 6; i++) line(c, 440 + i * 16, 262 - Math.sin(i / 5 * Math.PI) * 8, 440 + i * 16, 246 - Math.sin(i / 5 * Math.PI) * 8, '#3c2f33', 3);
  // canal water
  const wg = c.createLinearGradient(0, 280, 0, H);
  wg.addColorStop(0, '#3f8ea6'); wg.addColorStop(1, '#1d5d74');
  c.fillStyle = wg; c.fillRect(0, 280, W, H - 280);
  const r = rng(7);
  for (let i = 0; i < 46; i++) {
    const x = r() * W, y = 288 + r() * 100, len = 14 + r() * 42;
    line(c, x, y, x + len, y, `rgba(255,255,255,${.1 + r() * .22})`, 2);
  }
  houses.forEach(([x, , col]) => rect(c, x + 6, 282, 52, 26, col + '55'));
  // houseboat
  poly(c, [[176, 318], [368, 318], [344, 346], [198, 346]], '#33414e');
  rect(c, 176, 312, 192, 8, d('stripe') ? '#e8b13c' : '#c8452c');
  rrect(c, 206, 278, 128, 36, 5, '#f0e3c8');
  rect(c, 206, 272, 128, 9, '#7a4a2e');
  for (let i = 0; i < 4; i++) windowPane(c, 216 + i * 30, 286, 18, 18, i % 2 === 0);
  line(c, 196, 314, 196, 268, '#5b3a22', 3);
  if (!d('flag')) poly(c, [[196, 268], [224, 275], [196, 283]], '#e03a24');
  circ(c, 352, 306, 9, '#fff'); arc(c, 352, 306, 9, 0, A.TAU, '#c8452c', 4); // life ring
  ell(c, 272, 356, 96, 7, 'rgba(255,255,255,.18)');
  // duck + ripples
  if (!d('duck')) {
    ell(c, 442, 334, 17, 10, '#f5f0e2'); circ(c, 457, 326, 8, '#2e7d5b');
    poly(c, [[463, 326], [474, 329], [463, 332]], '#f2a03c');
    circ(c, 459, 324, 1.8, '#1c1c1c'); ell(c, 438, 331, 9, 5, '#c9b18c');
  }
  arc(c, 442, 346, 24, .15, Math.PI - .15, 'rgba(255,255,255,.5)', 2);
  arc(c, 96, 318, 16, .15, Math.PI - .15, 'rgba(255,255,255,.4)', 2);
  // bicycles leaning on the quay rail
  const bike = (x, y, col) => {
    arc(c, x, y, 17, 0, A.TAU, '#26313a', 3.4); arc(c, x + 46, y, 17, 0, A.TAU, '#26313a', 3.4);
    line(c, x, y, x + 20, y - 20, col, 4); line(c, x + 20, y - 20, x + 42, y - 22, col, 4);
    line(c, x + 42, y - 22, x + 46, y, col, 4); line(c, x + 20, y - 20, x + 24, y, col, 4);
    line(c, x + 14, y - 26, x + 26, y - 26, '#26313a', 4);
    line(c, x + 42, y - 22, x + 48, y - 30, '#26313a', 3.4);
    rrect(c, x + 46, y - 26, 16, 13, 3, '#a97f4e');
  };
  bike(52, 366, d('bike') ? '#2e7d8c' : '#c8452c');
  bike(392, 372, '#33414e');
  line(c, 0, 292, W, 292, 'rgba(38,49,58,.0)', 1);
  vignette(c);
}

/* ----------------------------------------------------------------- reef */
function fish(c, x, y, s, col, flip = 1, stripe = null) {
  ell(c, x, y, 17 * s, 9 * s, col);
  poly(c, [[x - 15 * s * flip, y], [x - 28 * s * flip, y - 10 * s], [x - 28 * s * flip, y + 10 * s]], col);
  if (stripe) { ell(c, x + 3 * s * flip, y, 4 * s, 8.4 * s, stripe); ell(c, x - 7 * s * flip, y, 3 * s, 7.6 * s, stripe); }
  circ(c, x + 10 * s * flip, y - 2 * s, 2.2 * s, '#14202b');
  arc(c, x + 4 * s * flip, y, 7 * s, -1.1, 1.1, 'rgba(0,0,0,.25)', 2 * s);
}
function coralBranch(c, x, y, s, col) {
  const branch = (bx, by, ang, len, w) => {
    const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
    line(c, bx, by, ex, ey, col, w); circ(c, ex, ey, w * .62, col);
    if (len > 13 * s) { branch(ex, ey, ang - .5, len * .72, w * .75); branch(ex, ey, ang + .45, len * .7, w * .75); }
  };
  branch(x, y, -Math.PI / 2, 30 * s, 7 * s);
}
function drawReef(c, d) {
  A.sky(c, [[0, '#7fd4e8'], [.4, '#2b9dbd'], [1, '#0d5a7d']]);
  for (let i = 0; i < 5; i++)
    poly(c, [[40 + i * 105, 0], [86 + i * 105, 0], [30 + i * 105, 250], [-16 + i * 105, 250]], 'rgba(255,255,220,.10)');
  speckle(c, 21, 70, 0, 10, W, 300, ['rgba(255,255,255,.5)'], 1.4);
  // distant reef silhouettes
  ell(c, 60, 330, 130, 62, 'rgba(10,70,95,.55)'); ell(c, 470, 336, 140, 66, 'rgba(10,70,95,.5)');
  // sand
  poly(c, [[0, 344], [120, 330], [270, 344], [400, 332], [528, 346], [528, 396], [0, 396]], '#eed9a4');
  speckle(c, 22, 110, 0, 340, W, 394, ['#d9bd7e', '#fff3cf', '#c8a55e'], 1.8);
  // rocks
  ell(c, 92, 348, 66, 30, '#5d7a80'); ell(c, 448, 350, 74, 32, '#55707a'); ell(c, 268, 362, 52, 22, '#67868c');
  // corals & anemones
  coralBranch(c, 62, 352, 1.15, '#ff7e67'); coralBranch(c, 128, 358, .85, '#ffb35c');
  coralBranch(c, 470, 356, 1.05, '#ff6b9d'); coralBranch(c, 404, 362, .7, '#c084fc');
  const anem = (x, y, col) => { for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + (i - 4) * .28;
    line(c, x, y, x + Math.cos(a) * 22, y + Math.sin(a) * 22, col, 4); circ(c, x + Math.cos(a) * 22, y + Math.sin(a) * 22, 3.4, col); } };
  anem(196, 356, d('anemone') ? '#ffd166' : '#7ee8c7'); anem(338, 360, '#f9a8d4');
  for (const [x, y, col] of [[160, 366, '#ffd166'], [368, 372, '#ff8fab'], [250, 378, '#8ecae6']])
    { ell(c, x, y, 20, 11, col); for (let i = -2; i < 3; i++) line(c, x + i * 7, y - 8, x + i * 7, y + 8, 'rgba(0,0,0,.18)', 2.4); }
  // seaweed
  const weed = (x, h, col) => { c.strokeStyle = col; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath();
    c.moveTo(x, 396); c.bezierCurveTo(x - 14, 396 - h * .4, x + 14, 396 - h * .7, x - 4, 396 - h); c.stroke(); };
  weed(24, 120, '#1f9d74'); weed(44, 88, '#27b083'); weed(502, 132, '#1f9d74'); weed(482, 92, '#27b083');
  // treasure chest
  rrect(c, 238, 330, 58, 34, 4, '#7a4a2e'); arc(c, 267, 332, 29, Math.PI, 0, '#8a5836', 16);
  rect(c, 238, 344, 58, 5, '#e8b13c'); rrect(c, 260, 340, 14, 16, 3, '#ffd94d'); circ(c, 267, 347, 3, '#7a4a2e');
  if (d('gems')) { circ(c, 252, 326, 6, '#e03a24'); circ(c, 268, 320, 7, '#3ec6e0'); circ(c, 284, 326, 6, '#7ee8c7'); star(c, 267, 308, 8, '#ffd94d'); }
  // starfish + shells
  star(c, 120, 380, 15, d('starfish') ? '#3ec6e0' : '#ff9f45');
  circ(c, 120, 380, 3, 'rgba(0,0,0,.25)');
  ell(c, 428, 382, 13, 9, '#f9c6d8'); arc(c, 428, 382, 8, Math.PI, 0, '#e58bb1', 2.4);
  ell(c, 60, 386, 11, 7, '#fff1d6');
  // turtle
  const tx = 392, ty = 118;
  ell(c, tx, ty, 46, 30, '#3f9d63'); ell(c, tx, ty - 4, 36, 22, '#57b877');
  for (const [hx, hy] of [[-18, -8], [4, -12], [20, -4], [-6, 6], [14, 8]])
    poly(c, [[tx + hx - 9, ty + hy], [tx + hx, ty + hy - 8], [tx + hx + 9, ty + hy], [tx + hx, ty + hy + 8]], '#2e7d4f');
  circ(c, tx + 52, ty - 8, 13, '#7fc98f'); circ(c, tx + 56, ty - 11, 2.4, '#14202b');
  ell(c, tx - 30, ty + 28, 17, 8, '#57b877', .7); ell(c, tx + 30, ty + 28, 17, 8, '#57b877', -.7);
  ell(c, tx - 48, ty + 4, 13, 7, '#57b877', -.5);
  // octopus
  const ox = 108, oy = 300;
  ell(c, ox, oy - 26, 30, 34, d('octopus') ? '#3ec6e0' : '#b565d8');
  for (let i = 0; i < 6; i++) { const a = Math.PI * (.15 + i * .14);
    arc(c, ox + Math.cos(a) * 26, oy + 8, 13, Math.PI, Math.PI * 2.1, d('octopus') ? '#3ec6e0' : '#b565d8', 8); }
  circ(c, ox - 11, oy - 30, 5, '#fff'); circ(c, ox + 11, oy - 30, 5, '#fff');
  circ(c, ox - 11, oy - 30, 2.6, '#14202b'); circ(c, ox + 11, oy - 30, 2.6, '#14202b');
  arc(c, ox, oy - 16, 8, .2, Math.PI - .2, '#5e2a7a', 2.6);
  circ(c, ox - 20, oy - 18, 5, 'rgba(255,150,180,.7)'); circ(c, ox + 20, oy - 18, 5, 'rgba(255,150,180,.7)');
  // clownfish pair + school
  fish(c, 196, 318, 1, '#ff8c42', 1, '#ffffff'); fish(c, 232, 336, .8, '#ff8c42', -1, '#ffffff');
  const school = [[70, 90], [112, 70], [150, 96], [104, 122], [66, 132], [188, 66], [228, 88]];
  school.forEach(([x, y], i) => { if (i === 3 && d('school')) return; fish(c, x, y, .72, '#ffd166', 1, '#f28c28'); });
  fish(c, 300, 180, 1.25, d('bluefish') ? '#ff8fab' : '#4cc9f0', -1, '#4361ee');
  if (!d('angelfish')) { ell(c, 452, 218, 22, 26, '#ffe66d'); poly(c, [[432, 218], [412, 200], [412, 236]], '#ffe66d');
    ell(c, 456, 218, 6, 24, '#22223b'); circ(c, 466, 210, 3, '#14202b'); }
  // seahorse
  const sx = 486, sy = 150, scol = d('seahorse') ? '#ff6b9d' : '#ffb35c';
  arc(c, sx, sy + 26, 17, Math.PI * .4, Math.PI * 1.9, scol, 9);
  line(c, sx - 8, sy + 16, sx - 2, sy - 22, scol, 11);
  circ(c, sx + 2, sy - 26, 10, scol); poly(c, [[sx + 8, sy - 28], [sx + 24, sy - 24], [sx + 8, sy - 19]], scol);
  poly(c, [[sx - 8, sy - 34], [sx - 16, sy - 46], [sx + 2, sy - 38]], scol);
  circ(c, sx + 4, sy - 28, 2.2, '#14202b');
  ell(c, sx - 14, sy - 2, 10, 6, 'rgba(255,255,255,.55)', -.6);
  // jellyfish
  const jx = 262, jy = 84;
  arc(c, jx, jy, 24, Math.PI, 0, 'rgba(249,168,212,.9)', 20);
  for (let i = -2; i < 3; i++) { c.strokeStyle = 'rgba(249,168,212,.75)'; c.lineWidth = 3.4; c.beginPath();
    c.moveTo(jx + i * 9, jy + 2); c.bezierCurveTo(jx + i * 9 - 8, jy + 22, jx + i * 9 + 8, jy + 34, jx + i * 9, jy + 52); c.stroke(); }
  if (!d('jellyspots')) { circ(c, jx - 10, jy - 12, 4, '#fff'); circ(c, jx + 9, jy - 16, 3.2, '#fff'); circ(c, jx + 1, jy - 6, 2.6, '#fff'); }
  // bubbles
  const bubbles = [[330, 250, 6], [344, 226, 4.4], [336, 200, 7], [150, 210, 5], [164, 186, 3.6], [458, 290, 5]];
  for (const [x, y, r] of bubbles) { arc(c, x, y, r, 0, A.TAU, 'rgba(255,255,255,.75)', 1.8); circ(c, x - r * .35, y - r * .35, r * .24, 'rgba(255,255,255,.9)'); }
  if (d('bubble')) { arc(c, 372, 262, 9, 0, A.TAU, 'rgba(255,255,255,.85)', 2.2); circ(c, 369, 259, 2.2, '#fff'); }
  vignette(c, 'rgba(4,40,60,.22)');
}

/* -------------------------------------------------------------- library */
function bookRow(c, x, y, w, seed, gapAt = -1) {
  const cols = ['#a63d40', '#2e6f73', '#d9a441', '#4a5d8f', '#7a4a7e', '#3f7d4e', '#c46a35', '#845ec2'];
  const r = rng(seed); let bx = x, i = 0;
  while (bx < x + w - 12) {
    const bw = 9 + r() * 8, bh = 34 + r() * 14;
    if (i !== gapAt) {
      rect(c, bx, y - bh, bw, bh, cols[(r() * cols.length) | 0]);
      rect(c, bx + 1.5, y - bh + 5, bw - 3, 3, 'rgba(255,240,200,.75)');
      rect(c, bx + 1.5, y - 9, bw - 3, 3, 'rgba(255,240,200,.55)');
    } else r();
    bx += bw + 1.6; i++;
  }
}
function drawLibrary(c, d) {
  A.sky(c, [[0, '#4a3428'], [1, '#2e2019']]);
  rect(c, 0, 0, W, 318, '#5d4232');
  speckle(c, 31, 60, 0, 0, W, 300, ['rgba(255,220,170,.06)'], 2);
  // floor + rug
  poly(c, [[0, 318], [W, 318], [W, 396], [0, 396]], '#7a5230');
  for (let i = 0; i < 7; i++) line(c, 0, 330 + i * 11, W, 330 + i * 11, 'rgba(0,0,0,.18)', 2);
  ell(c, 264, 366, 168, 26, d('rug') ? '#2e6f73' : '#8c3b34');
  ell(c, 264, 366, 138, 19, d('rug') ? '#3d8b8f' : '#a34a3e');
  ell(c, 264, 366, 96, 12, d('rug') ? '#2e6f73' : '#8c3b34');
  // bookcases left & right
  for (const bx of [10, 392]) {
    rect(c, bx, 36, 126, 282, '#3c281a'); rect(c, bx + 6, 42, 114, 270, '#4e3524');
    for (let s = 0; s < 4; s++) {
      const sy = 108 + s * 66;
      bookRow(c, bx + 12, sy, 102, bx + s * 13, (bx === 10 && s === 1 && d('bookgap')) ? 4 : -1);
      rect(c, bx + 6, sy, 114, 7, '#3c281a');
    }
    rect(c, bx, 28, 126, 10, '#2e1e12');
  }
  // arched window, moon, stars
  rrect(c, 196, 34, 136, 196, 62, '#1d2b4a');
  rrect(c, 204, 42, 120, 180, 56, '#24365e');
  speckle(c, 33, 46, 212, 52, 316, 210, ['#ffffff', '#ffe9a8'], 1.5);
  if (!d('moon')) { circ(c, 292, 82, 19, '#f7ead0'); circ(c, 284, 76, 16, '#24365e'); }
  else { circ(c, 292, 82, 19, '#f7ead0'); circ(c, 286, 88, 3.4, '#e2d2ae'); circ(c, 298, 74, 2.6, '#e2d2ae'); }
  poly(c, [[204, 222], [252, 168], [292, 204], [324, 176], [324, 222]], '#16233d');
  line(c, 264, 42, 264, 222, '#3c281a', 6); line(c, 204, 132, 324, 132, '#3c281a', 6);
  rrect(c, 190, 224, 148, 12, 4, '#3c281a');
  // curtains
  poly(c, [[196, 30], [232, 30], [222, 236], [196, 236]], d('curtain') ? '#2e6f73' : '#7a2e3d');
  poly(c, [[332, 30], [296, 30], [306, 236], [332, 236]], '#7a2e3d');
  line(c, 188, 28, 340, 28, '#c9a24d', 5); circ(c, 188, 28, 6, '#c9a24d'); circ(c, 340, 28, 6, '#c9a24d');
  // painting above fireplace side
  rrect(c, 150, 52, 34, 46, 3, '#c9a24d'); rect(c, 155, 57, 24, 36, '#87b5c9');
  poly(c, [[155, 93], [167, 70], [179, 93]], '#3f7d4e'); circ(c, 172, 64, 4.4, '#ffd94d');
  // clock
  circ(c, 356, 72, 24, '#f3ead8'); arc(c, 356, 72, 24, 0, A.TAU, '#8a5a2e', 5);
  for (let i = 0; i < 12; i++) { const a = i / 12 * A.TAU;
    line(c, 356 + Math.cos(a) * 18, 72 + Math.sin(a) * 18, 356 + Math.cos(a) * 21, 72 + Math.sin(a) * 21, '#5d4232', 2); }
  const hourA = d('clock') ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 2.1;
  line(c, 356, 72, 356 + Math.cos(hourA) * 12, 72 + Math.sin(hourA) * 12, '#2e2019', 4);
  line(c, 356, 72, 356 + Math.cos(-.6) * 17, 72 + Math.sin(-.6) * 17, '#2e2019', 3);
  circ(c, 356, 72, 3, '#a63d40');
  // fireplace (centre-left under window offset) actually right of window base
  rrect(c, 222, 252, 92, 66, 5, '#6e3b2e');
  for (let i = 0; i < 4; i++) line(c, 222, 266 + i * 14, 314, 266 + i * 14, 'rgba(0,0,0,.25)', 2);
  rrect(c, 240, 272, 56, 46, 20, '#241612');
  ell(c, 268, 306, 20, 10, '#5b3a22');
  const flame = (x, y, s, col) => poly(c, [[x - 9 * s, y], [x, y - 30 * s], [x + 9 * s, y]], col);
  flame(268, 312, 1, '#f28c28'); flame(254, 312, .7, '#e85d2c'); flame(282, 312, .75, '#e85d2c');
  flame(268, 312, .55, '#ffd94d');
  circ(c, 268, 282, 30, 'rgba(255,170,60,.16)');
  rect(c, 214, 244, 108, 10, '#3c281a');
  // mantel props: candlesticks + tiny plant
  for (const cx of [230, 306]) { rect(c, cx - 2, 222, 4, 22, '#f3ead8');
    ell(c, cx, 216, 4, 7, '#ffd94d'); circ(c, cx, 216, 11, 'rgba(255,200,80,.3)'); }
  if (!d('plant')) { poly(c, [[258, 244], [278, 244], [274, 228], [262, 228]], '#b5542e');
    for (let i = -2; i < 3; i++) ell(c, 268 + i * 7, 218 - Math.abs(i) * -2, 6, 11, '#3f9d63', i * .35); }
  // armchair + cat
  const chair = d('chair') ? '#2e6f73' : '#8c3b34';
  rrect(c, 118, 252, 74, 66, 16, chair); rrect(c, 126, 232, 58, 44, 16, chair);
  rrect(c, 110, 276, 24, 42, 11, chair); rrect(c, 176, 276, 24, 42, 11, chair);
  rrect(c, 134, 284, 44, 22, 8, 'rgba(255,255,255,.16)');
  line(c, 126, 318, 122, 334, '#3c281a', 6); line(c, 186, 318, 190, 334, '#3c281a', 6);
  if (!d('cat')) {
    ell(c, 156, 292, 19, 10, '#e8913c'); circ(c, 172, 284, 9, '#e8913c');
    poly(c, [[166, 278], [168, 268], [173, 277]], '#e8913c'); poly(c, [[174, 277], [179, 268], [180, 278]], '#e8913c');
    arc(c, 140, 290, 12, Math.PI * .6, Math.PI * 1.5, '#e8913c', 5);
    line(c, 168, 285, 172, 285, '#5d3420', 2); line(c, 176, 285, 180, 285, '#5d3420', 2);
    for (let i = 0; i < 3; i++) line(c, 148 + i * 8, 284, 148 + i * 8, 292, '#c46a1e', 3);
  }
  // side table, lamp, teacup, open book
  ell(c, 356, 306, 34, 8, '#4e3524'); rect(c, 352, 306, 8, 30, '#3c281a');
  line(c, 342, 302, 342, 262, '#8a5a2e', 4);
  poly(c, [[324, 262], [360, 262], [350, 236], [334, 236]], d('lampshade') ? '#7ec8f7' : '#f2c14e');
  circ(c, 342, 262, 26, 'rgba(255,210,110,.20)');
  ell(c, 372, 300, 10, 5, '#f3ead8'); arc(c, 382, 299, 5, -1.2, 1.2, '#f3ead8', 2.4);
  poly(c, [[330, 318], [348, 312], [348, 324], [330, 330]], '#fffaf0');
  poly(c, [[366, 318], [348, 312], [348, 324], [366, 330]], '#f3ead8');
  // globe
  circ(c, 452, 268, 30, '#7ec8d8');
  ell(c, 440, 256, 13, 9, '#3f9d63', .5); ell(c, 464, 278, 11, 8, '#3f9d63', -.4); ell(c, 458, 252, 8, 6, '#57b877');
  arc(c, 452, 268, 34, Math.PI * .35, Math.PI * 1.25, '#c9a24d', 4);
  line(c, 452, 300, 452, 318, '#3c281a', 6); ell(c, 452, 322, 20, 5, '#3c281a');
  if (d('globehat')) { ell(c, 452, 240, 24, 7, '#a63d40'); rrect(c, 438, 222, 28, 18, 5, '#a63d40'); }
  // rolling ladder against left shelves
  line(c, 158, 330, 132, 120, '#8a5a2e', 6); line(c, 186, 330, 160, 120, '#8a5a2e', 6);
  for (let i = 0; i < 6; i++) { const t = i / 5;
    line(c, 158 - 26 * t, 330 - 210 * t, 186 - 26 * t, 330 - 210 * t, '#a97f4e', 5); }
  // stacked books on floor
  const stackCols = ['#2e6f73', '#a63d40', '#d9a441'];
  stackCols.forEach((col, i) => rrect(c, 66 - i * 3, 352 - i * 13, 52, 12, 3, col));
  vignette(c, 'rgba(20,10,4,.3)');
}

/* -------------------------------------------------------------- balloons */
function balloon(c, x, y, s, cols, pattern) {
  const [a, b] = cols;
  ell(c, x, y, 34 * s, 40 * s, a);
  c.save(); c.beginPath(); c.ellipse(x, y, 34 * s, 40 * s, 0, 0, A.TAU); c.clip();
  if (pattern === 'stripes') { for (let i = -2; i < 3; i++) if (i % 2 === 0)
    ell(c, x + i * 15 * s, y, 8 * s, 42 * s, b); }
  else if (pattern === 'band') { rect(c, x - 36 * s, y - 10 * s, 72 * s, 20 * s, b);
    for (let i = -2; i < 3; i++) star(c, x + i * 15 * s, y, 5.4 * s, '#fff7e0'); }
  else if (pattern === 'dots') for (const [dx, dy] of [[-18, -18], [4, -28], [20, -6], [-8, 4], [14, 18], [-22, 14]])
    circ(c, x + dx * s, y + dy * s, 6 * s, b);
  else if (pattern === 'zig') { c.strokeStyle = b; c.lineWidth = 7 * s; c.beginPath();
    for (let i = 0; i <= 6; i++) { const px = x - 36 * s + i * 12 * s, py = y + (i % 2 ? -12 : 12) * s;
      i ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }
  ell(c, x - 13 * s, y - 16 * s, 10 * s, 17 * s, 'rgba(255,255,255,.35)', .4);
  c.restore();
  poly(c, [[x - 13 * s, y + 36 * s], [x + 13 * s, y + 36 * s], [x + 8 * s, y + 50 * s], [x - 8 * s, y + 50 * s]], '#5d4232');
  line(c, x - 16 * s, y + 30 * s, x - 8 * s, y + 50 * s, '#4a3428', 2);
  line(c, x + 16 * s, y + 30 * s, x + 8 * s, y + 50 * s, '#4a3428', 2);
  rrect(c, x - 11 * s, y + 50 * s, 22 * s, 16 * s, 3 * s, '#a97f4e');
  line(c, x - 11 * s, y + 58 * s, x + 11 * s, y + 58 * s, '#7a5c38', 2 * s);
}
function drawBalloons(c, d) {
  A.sky(c, [[0, '#5aa7e8'], [.5, '#a8dcf5'], [.78, '#ffe3b3'], [1, '#ffd9a0']]);
  sun(c, 66, 58, 26, '#fff0b3');
  if (!d('cloud')) cloud(c, 180, 52, .9); cloud(c, 400, 40, 1.05); cloud(c, 486, 110, .7); cloud(c, 96, 128, .65);
  bird(c, 250, 44, .9); bird(c, 292, 60, .7);
  if (!d('birds')) { bird(c, 330, 38, 1); bird(c, 364, 54, .8); }
  // far hills + field
  ell(c, 90, 330, 230, 78, '#7fb069'); ell(c, 450, 336, 240, 84, '#6da35c');
  rect(c, 0, 330, W, 66, '#5c9450');
  speckle(c, 41, 130, 0, 334, W, 394, ['#4c7f42', '#8fce7a', '#fff3b0'], 1.7);
  for (let i = 0; i < 16; i++) flower(c, 18 + i * 33, 384 - (i % 3) * 7, .75, ['#ff8fab', '#ffd166', '#ffffff'][i % 3]);
  // hero balloon centre-left
  balloon(c, 150, 150, 1.55, d('hero') ? ['#2e9dbd', '#ffd166'] : ['#e8483f', '#ffd166'], 'stripes');
  // supporting balloons
  balloon(c, 330, 104, 1.0, ['#7a4a9e', '#f2c14e'], d('pattern') ? 'dots' : 'band');
  balloon(c, 448, 168, 1.18, ['#2e9d74', '#ffffff'], 'dots');
  balloon(c, 66, 236, .62, ['#f28c28', '#a63d40'], 'dots');
  balloon(c, 258, 216, .55, ['#4361ee', '#ffffff'], 'stripes');
  if (!d('smallballoon')) balloon(c, 508, 66, .5, ['#ff6b9d', '#ffffff'], 'band');
  // pennant string between poles
  line(c, 20, 300, 20, 356, '#5d4232', 5); line(c, 508, 300, 508, 356, '#5d4232', 5);
  c.strokeStyle = '#4a3428'; c.lineWidth = 2; c.beginPath();
  c.moveTo(20, 302); c.quadraticCurveTo(264, 344, 508, 302); c.stroke();
  const flagCols = ['#e8483f', '#ffd166', '#2e9dbd', '#57b877', '#ff8fab'];
  for (let i = 0; i < 13; i++) {
    const t = (i + .5) / 13, x = 20 + 488 * t, y = 302 + 2 * (1 - t) * t * 42;
    const col = (i === 6 && d('pennant')) ? '#22223b' : flagCols[i % 5];
    poly(c, [[x - 9, y], [x + 9, y], [x, y + 18]], col);
  }
  // tents
  const tent = (x, y, s, col) => {
    poly(c, [[x - 44 * s, y], [x + 44 * s, y], [x, y - 52 * s]], col);
    poly(c, [[x - 44 * s, y], [x - 15 * s, y], [x, y - 52 * s]], 'rgba(255,255,255,.85)');
    poly(c, [[x + 44 * s, y], [x + 15 * s, y], [x, y - 52 * s]], 'rgba(255,255,255,.85)');
    poly(c, [[x - 11 * s, y], [x + 11 * s, y], [x, y - 30 * s]], '#3c2a20');
    line(c, x, y - 52 * s, x, y - 66 * s, '#5d4232', 3);
    poly(c, [[x, y - 66 * s], [x + 18 * s, y - 60 * s], [x, y - 54 * s]], '#ffd166');
  };
  tent(96, 366, 1, '#e8483f'); tent(428, 370, 1.08, '#2e6f9e');
  if (d('tentflag')) poly(c, [[428, 298], [452, 306], [428, 314]], '#e8483f');
  // ferris wheel silhouette right-back
  const fx = 356, fy = 292;
  arc(c, fx, fy, 44, 0, A.TAU, 'rgba(70,60,90,.75)', 4);
  for (let i = 0; i < 8; i++) { const a = i / 8 * A.TAU + .3;
    line(c, fx, fy, fx + Math.cos(a) * 44, fy + Math.sin(a) * 44, 'rgba(70,60,90,.6)', 2.4);
    rrect(c, fx + Math.cos(a) * 44 - 6, fy + Math.sin(a) * 44 - 4, 12, 10, 3, flagCols[i % 5]); }
  line(c, fx, fy, fx - 26, 356, '#4a3f5e', 5); line(c, fx, fy, fx + 26, 356, '#4a3f5e', 5);
  circ(c, fx, fy, d('hub') ? 13 : 6, d('hub') ? '#e8483f' : '#ffd166');
  // crowd silhouettes with balloons on strings
  const person = (x, y, col, hat) => {
    circ(c, x, y - 26, 7, '#f2c49b'); rrect(c, x - 7, y - 19, 14, 24, 6, col);
    line(c, x - 4, y + 5, x - 5, y + 18, '#33404f', 5); line(c, x + 4, y + 5, x + 6, y + 18, '#33404f', 5);
    if (hat) { ell(c, x, y - 31, 11, 3.4, hat); rrect(c, x - 6, y - 40, 12, 9, 3, hat); }
  };
  person(196, 352, '#4361ee', '#ffd166'); person(228, 358, '#e8483f', null);
  person(292, 354, '#2e9d74', '#ffffff'); person(322, 360, '#7a4a9e', null);
  if (!d('kid')) { person(258, 366, '#f28c28', '#2e9dbd');
    line(c, 264, 344, 282, 316, '#4a3428', 1.6); ell(c, 284, 304, 11, 14, '#ff6b9d');
    poly(c, [[280, 317], [288, 317], [284, 323]], '#ff6b9d'); }
  // picnic blanket + basket
  poly(c, [[150, 382], [216, 382], [228, 394], [138, 394]], d('blanket') ? '#2e9dbd' : '#e8483f');
  for (let i = 0; i < 4; i++) line(c, 158 + i * 16, 382, 152 + i * 16, 394, 'rgba(255,255,255,.7)', 3);
  rrect(c, 176, 368, 26, 15, 3, '#a97f4e'); arc(c, 189, 368, 11, Math.PI, 0, '#7a5c38', 3.4);
  vignette(c, 'rgba(60,35,10,.14)');
}

/* ------------------------------------------------------- desert station */
function cactus(c, x, y, s, flowerCol = null) {
  rrect(c, x - 9 * s, y - 74 * s, 18 * s, 74 * s, 9 * s, '#2e7d4f');
  rrect(c, x - 30 * s, y - 52 * s, 13 * s, 30 * s, 6 * s, '#2e7d4f');
  rrect(c, x - 30 * s, y - 30 * s, 24 * s, 12 * s, 6 * s, '#2e7d4f');
  rrect(c, x + 18 * s, y - 62 * s, 13 * s, 34 * s, 6 * s, '#35915c');
  rrect(c, x + 6 * s, y - 38 * s, 24 * s, 12 * s, 6 * s, '#35915c');
  for (let i = -1; i < 2; i++) line(c, x + i * 6 * s, y - 68 * s, x + i * 6 * s, y - 6 * s, 'rgba(255,255,255,.22)', 2);
  if (flowerCol) flower(c, x, y - 78 * s, 1.1 * s, flowerCol);
}
function drawDesert(c, d) {
  A.sky(c, [[0, '#f7b267'], [.45, '#f4845f'], [.75, '#e8a87c'], [1, '#f2d5a0']]);
  sun(c, 84, 70, 30, '#fff3b0');
  cloud(c, 250, 52, .85, 'rgba(255,235,215,.9)'); cloud(c, 448, 84, .7, 'rgba(255,235,215,.85)');
  // mesas
  poly(c, [[-10, 238], [30, 150], [150, 150], [186, 238]], '#b5542e');
  poly(c, [[30, 150], [150, 150], [158, 172], [22, 172]], '#c96a3f');
  poly(c, [[330, 238], [372, 128], [492, 128], [538, 238]], '#a34a30');
  poly(c, [[372, 128], [492, 128], [500, 152], [364, 152]], '#bc5c38');
  for (const [x, y, w] of [[40, 196, 120], [386, 186, 110], [396, 212, 92]])
    rect(c, x, y, w, 7, 'rgba(255,220,180,.35)');
  // vulture
  const vx = 300, vy = 66;
  ell(c, vx, vy, 13, 6, '#3c2a20'); circ(c, vx + 14, vy - 3, 5, '#e8d8c8');
  poly(c, [[vx - 4, vy - 2], [vx - 42, vy - 16], [vx - 34, vy + 2], [vx - 6, vy + 4]], '#4a3428');
  poly(c, [[vx + 4, vy - 2], [vx + 40, vy - 18], [vx + 34, vy + 2], [vx + 6, vy + 4]], '#4a3428');
  if (d('vulturehat')) { ell(c, vx + 14, vy - 8, 10, 3, '#7a4a2e'); rrect(c, vx + 8, vy - 16, 12, 8, 3, '#7a4a2e'); }
  // ground
  rect(c, 0, 238, W, 158, '#e8b877');
  speckle(c, 51, 140, 0, 244, W, 394, ['#d19a55', '#f7d9a0', '#b57e42'], 2);
  ell(c, 120, 300, 130, 16, 'rgba(190,130,70,.35)'); ell(c, 430, 316, 120, 15, 'rgba(190,130,70,.3)');
  // station building left
  rect(c, 18, 196, 150, 88, '#e8d3ae'); rect(c, 18, 196, 150, 10, '#c9a877');
  poly(c, [[8, 198], [178, 198], [150, 168], [36, 168]], '#8c4a2e');
  rrect(c, 38, 176, 110, 24, 4, '#4a3428');
  text(c, d('sign') ? 'DUSTY' : 'DEPOT', 93, 189, 19, '#ffd873');
  windowPane(c, 34, 222, 26, 34, true, '#8a5a2e'); windowPane(c, 126, 222, 26, 34, false, '#8a5a2e');
  rrect(c, 76, 226, 32, 58, 4, '#6e3b2e'); circ(c, 101, 256, 3, '#ffd94d');
  rect(c, 8, 282, 176, 10, '#a97f4e');
  for (let i = 0; i < 6; i++) rect(c, 14 + i * 30, 282, 4, 10, '#7a5c38');
  // water tower
  line(c, 452, 284, 466, 196, '#5d4232', 6); line(c, 508, 284, 494, 196, '#5d4232', 6);
  line(c, 458, 248, 502, 248, '#5d4232', 4); line(c, 458, 248, 498, 214, '#5d4232', 3);
  line(c, 502, 248, 462, 214, '#5d4232', 3);
  rrect(c, 446, 140, 68, 58, 8, d('tower') ? '#2e7d8c' : '#a97f4e');
  poly(c, [[442, 142], [518, 142], [480, 114]], '#6e3b2e');
  for (let i = 0; i < 3; i++) line(c, 446, 156 + i * 16, 514, 156 + i * 16, 'rgba(0,0,0,.25)', 3);
  line(c, 480, 198, 480, 226, '#5d4232', 6); poly(c, [[470, 226], [490, 226], [480, 240]], '#5d4232');
  // train: locomotive + two cars on tracks
  rect(c, 0, 330, W, 10, '#8a6b4a');
  for (let i = 0; i < 18; i++) rect(c, 6 + i * 30, 326, 16, 16, '#6e4f30');
  line(c, 0, 330, W, 330, '#c8ccd2', 4); line(c, 0, 342, W, 342, '#c8ccd2', 4);
  const wheel = (x, y, r) => { circ(c, x, y, r, '#2b2118'); circ(c, x, y, r * .45, '#8a8f96');
    line(c, x - r, y, x + r, y, '#5d646c', 3); line(c, x, y - r, x, y + r, '#5d646c', 3); };
  // cars first (behind loco direction right)
  const car = (x, col, label) => {
    rrect(c, x, 258, 104, 52, 6, col); rect(c, x, 250, 104, 10, '#4a3428');
    for (let i = 0; i < 3; i++) windowPane(c, x + 12 + i * 32, 268, 20, 22, i !== 1, '#f3ead8');
    text(c, label, x + 52, 302, 12, 'rgba(255,247,224,.9)');
    wheel(x + 24, 322, 13); wheel(x + 80, 322, 13);
  };
  car(36, '#7a4a6b', 'SLEEPER'); car(152, '#2e6f73', 'DINING');
  // locomotive
  rrect(c, 268, 262, 118, 44, 10, d('loco') ? '#2e7d4f' : '#33414e');
  rrect(c, 268, 252, 118, 14, 7, d('loco') ? '#256b42' : '#26313a');
  rrect(c, 352, 218, 58, 62, 6, d('loco') ? '#2e7d4f' : '#33414e');
  windowPane(c, 362, 228, 22, 24, true); windowPane(c, 388, 228, 16, 24, true);
  rect(c, 346, 210, 70, 10, '#8c4a2e');
  rect(c, 282, 222, 18, 34, '#26313a'); ell(c, 291, 220, 17, 8, '#26313a'); // smokestack
  circ(c, 291, 196, 13, 'rgba(255,250,240,.85)'); circ(c, 304, 178, 17, 'rgba(255,250,240,.75)');
  circ(c, 322, 158, 21, 'rgba(255,250,240,.6)');
  if (d('smoke')) { circ(c, 348, 140, 24, 'rgba(90,80,80,.55)'); circ(c, 330, 176, 15, 'rgba(90,80,80,.5)'); }
  circ(c, 330, 244, 11, '#c9a24d'); // dome
  poly(c, [[410, 306], [446, 330], [410, 330]], '#8c4a2e'); // cowcatcher
  circ(c, 414, 272, 9, '#ffd94d'); circ(c, 414, 272, 14, 'rgba(255,217,77,.3)');
  rect(c, 262, 306, 160, 10, '#8c4a2e');
  wheel(292, 322, 15); wheel(336, 322, 15); wheel(384, 322, 19);
  line(c, 292, 322, 384, 322, '#c8ccd2', 4);
  text(c, '7', 381, 268, 20, '#ffd873');
  // signal
  line(c, 492, 330, 492, 268, '#33404f', 5);
  rrect(c, 482, 238, 20, 36, 6, '#26313a');
  circ(c, 492, 248, 6, d('signal') ? '#57e389' : '#e03a24');
  circ(c, 492, 264, 6, d('signal') ? '#5d646c' : '#57e389');
  // cacti, luggage, tumbleweed, skull
  cactus(c, 40, 392, .9, d('cactusflower') ? '#ff6b9d' : null);
  cactus(c, 512, 388, .72);
  if (!d('luggage')) {
    rrect(c, 196, 356, 44, 28, 5, '#8c5a2e'); rect(c, 196, 368, 44, 5, '#5d3a1e');
    rrect(c, 206, 334, 32, 22, 5, '#a63d40'); rect(c, 206, 343, 32, 4, '#6e2a2d');
    arc(c, 222, 334, 9, Math.PI, 0, '#5d3a1e', 3.4);
  }
  const tw = (x, y) => { const r = rng(9);
    for (let i = 0; i < 22; i++) { const a = r() * A.TAU;
      arc(c, x + (r() - .5) * 14, y + (r() - .5) * 12, 6 + r() * 10, a, a + 2.2, '#b58a4e', 2); } };
  tw(d('tumbleweed') ? 330 : 292, 374);
  ell(c, 452, 376, 15, 11, '#f3ead8'); circ(c, 447, 374, 3.6, '#8a7a5e'); circ(c, 458, 374, 3.6, '#8a7a5e');
  poly(c, [[438, 368], [424, 356], [442, 360]], '#f3ead8'); poly(c, [[466, 368], [480, 356], [462, 360]], '#f3ead8');
  vignette(c, 'rgba(90,40,10,.16)');
}

/* ---------------------------------------------------- lighthouse coast */
function drawLighthouse(c, d) {
  A.sky(c, [[0, '#1d2b4a'], [.45, '#33507e'], [.72, '#7fa8c9'], [1, '#cfdde8']]);
  speckle(c, 61, 90, 0, 6, W, 190, ['#ffffff', '#ffe9a8'], 1.5);
  if (!d('shooting')) { line(c, 120, 44, 168, 66, 'rgba(255,255,255,.9)', 3);
    line(c, 128, 38, 168, 58, 'rgba(255,255,255,.45)', 2); star(c, 172, 68, 6, '#fff'); }
  circ(c, 462, 56, 26, '#f7ead0'); circ(c, 450, 48, 22, '#24365e');
  cloud(c, 150, 84, .8, 'rgba(220,232,245,.85)'); cloud(c, 330, 52, .65, 'rgba(220,232,245,.7)');
  // sea
  const sg = c.createLinearGradient(0, 238, 0, H);
  sg.addColorStop(0, '#2b5d84'); sg.addColorStop(1, '#173d5c');
  c.fillStyle = sg; c.fillRect(0, 238, W, H - 238);
  const r = rng(63);
  for (let i = 0; i < 40; i++) line(c, r() * W, 248 + r() * 140, 0, 0, 'rgba(0,0,0,0)', 1),
    line(c, r() * W, 248 + r() * 140, r() * W, 0, 'rgba(0,0,0,0)', 1);
  for (let i = 0; i < 42; i++) { const x = r() * W, y = 248 + r() * 138;
    line(c, x, y, x + 16 + r() * 30, y, `rgba(200,230,250,${.12 + r() * .25})`, 2); }
  // moon glitter path
  for (let i = 0; i < 16; i++) line(c, 440 + (r() - .5) * 46, 252 + i * 9, 470 + (r() - .5) * 46, 252 + i * 9, 'rgba(247,234,208,.5)', 2.4);
  // ice floes
  for (const [x, y, s] of [[70, 330, 1], [196, 362, 1.3], [392, 344, .9], [486, 378, 1.2], [300, 306, .7]]) {
    poly(c, [[x - 34 * s, y], [x - 14 * s, y - 9 * s], [x + 16 * s, y - 8 * s], [x + 36 * s, y], [x + 18 * s, y + 8 * s], [x - 18 * s, y + 8 * s]], '#eaf4fa');
    poly(c, [[x - 14 * s, y - 9 * s], [x + 16 * s, y - 8 * s], [x + 6 * s, y], [x - 8 * s, y]], '#ffffff');
  }
  // rocky point + snow
  poly(c, [[0, 396], [0, 286], [70, 252], [168, 244], [238, 286], [262, 396]], '#4a5568');
  poly(c, [[0, 292], [70, 252], [168, 244], [220, 274], [150, 262], [60, 272], [0, 306]], '#f2f7fb');
  speckle(c, 64, 50, 0, 262, 240, 390, ['rgba(255,255,255,.5)', 'rgba(0,0,0,.2)'], 2);
  // lighthouse
  const lx = 118;
  poly(c, [[lx - 30, 252], [lx + 30, 252], [lx + 20, 108], [lx - 20, 108]], '#f5f0e6');
  c.save(); c.beginPath();
  c.moveTo(lx - 30, 252); c.lineTo(lx + 30, 252); c.lineTo(lx + 20, 108); c.lineTo(lx - 20, 108);
  c.closePath(); c.clip();
  const stripeCol = d('stripes') ? '#2e7d8c' : '#c8452c';
  for (const sy of [128, 168, 208]) rect(c, lx - 34, sy, 68, 22, stripeCol);
  rect(c, lx - 34, 108, 14, 144, 'rgba(0,0,0,.10)');
  c.restore();
  windowPane(c, lx - 7, 146, 14, 20, true, '#33404f');
  windowPane(c, lx - 7, 196, 14, 20, d('lhwindow'), '#33404f');
  rrect(c, lx - 10, 222, 20, 30, 8, '#33404f'); circ(c, lx + 5, 238, 2.2, '#ffd94d');
  rect(c, lx - 26, 100, 52, 9, '#33404f');
  for (let i = 0; i < 7; i++) line(c, lx - 24 + i * 8, 100, lx - 24 + i * 8, 88, '#33404f', 2.6);
  line(c, lx - 26, 88, lx + 26, 88, '#33404f', 3);
  rrect(c, lx - 15, 64, 30, 26, 4, '#ffd94d');
  line(c, lx, 64, lx, 90, '#33404f', 3);
  poly(c, [[lx - 20, 64], [lx + 20, 64], [lx, 40]], '#c8452c');
  circ(c, lx, 38, 4, '#33404f');
  // light beams
  poly(c, [[lx + 14, 70], [W, 26], [W, 118], [lx + 14, 84]], 'rgba(255,232,150,.30)');
  poly(c, [[lx - 14, 70], [0, 44], [0, 104], [lx - 14, 84]], 'rgba(255,232,150,.20)');
  circ(c, lx, 77, 20, 'rgba(255,232,150,.5)');
  // keeper cottage
  rect(c, 176, 282, 78, 46, '#e8dcc4');
  poly(c, [[168, 284], [262, 284], [215, 252]], '#7a3b34');
  poly(c, [[168, 284], [262, 284], [248, 268], [182, 268]], '#ffffff');
  rect(c, 234, 258, 12, 22, '#8a5a4a');
  circ(c, 240, 248, 7, 'rgba(255,255,255,.8)'); circ(c, 248, 236, 9, 'rgba(255,255,255,.65)');
  if (d('smoke')) circ(c, 258, 222, 12, 'rgba(255,255,255,.5)');
  windowPane(c, 186, 294, 18, 20, true, '#7a5c38');
  rrect(c, 216, 296, 18, 32, 4, '#5d4232');
  if (!d('wreath')) { arc(c, 225, 306, 7, 0, A.TAU, '#2e7d4f', 4.4);
    circ(c, 225, 299, 3, '#e03a24'); circ(c, 219, 311, 2.6, '#e03a24'); circ(c, 231, 311, 2.6, '#e03a24'); }
  // snowy pines
  pine(c, 34, 316, 1.05, '#1e4d3e', '#ffffff'); pine(c, 66, 332, .8, '#256552', '#ffffff');
  pine(c, 268, 330, .9, '#1e4d3e', '#ffffff');
  // snowman
  const mx = 150, my = 348;
  circ(c, mx, my, 17, '#ffffff'); circ(c, mx, my - 24, 12, '#ffffff');
  circ(c, mx - 4, my - 27, 1.9, '#222'); circ(c, mx + 4, my - 27, 1.9, '#222');
  poly(c, [[mx, my - 24], [mx + (d('nose') ? -16 : 16), my - 21], [mx, my - 19]], '#f28c28');
  rect(c, mx - 12, my - 15, 24, 6, d('scarf') ? '#2e7d8c' : '#c8452c');
  rect(c, mx + 6, my - 10, 7, 16, d('scarf') ? '#2e7d8c' : '#c8452c');
  line(c, mx - 14, my - 6, mx - 30, my - 20, '#5b3a22', 3.4);
  line(c, mx + 14, my - 6, mx + 29, my - 18, '#5b3a22', 3.4);
  circ(c, mx, my - 2, 2.2, '#33404f'); circ(c, mx, my + 6, 2.2, '#33404f');
  // fishing boat
  const bx = 356, by = 292;
  poly(c, [[bx - 40, by], [bx + 44, by], [bx + 30, by + 20], [bx - 26, by + 20]], '#8c4a2e');
  rect(c, bx - 40, by - 6, 84, 7, '#6e3b2e');
  line(c, bx, by - 4, bx, by - 58, '#5b3a22', 4);
  poly(c, [[bx + 3, by - 56], [bx + 3, by - 8], [bx + 34, by - 8]], d('sail') ? '#ffd166' : '#f5f0e6');
  if (!d('boatflag')) poly(c, [[bx, by - 58], [bx + 18, by - 53], [bx, by - 47]], '#2e9dbd');
  circ(c, bx - 22, by - 14, 7, '#f2c49b'); rrect(c, bx - 29, by - 8, 14, 12, 5, '#c8452c');
  ell(c, bx, by + 26, 46, 5, 'rgba(255,255,255,.25)');
  // seal on floe
  if (!d('seal')) {
    ell(c, 486, 368, 26, 12, '#9fb4c4', -.15); circ(c, 510, 358, 10, '#9fb4c4');
    circ(c, 513, 356, 2, '#222'); ell(c, 516, 361, 5, 3.4, '#c8d6e2');
    poly(c, [[462, 372], [446, 362], [448, 378]], '#8aa4b8');
    ell(c, 492, 376, 11, 5, '#8aa4b8', .4);
  }
  // falling snow
  speckle(c, 67, 110, 0, 0, W, H, ['rgba(255,255,255,.85)'], 2.1);
  vignette(c, 'rgba(8,18,38,.25)');
}

/* -------------------------------------------------------- jungle temple */
function drawTemple(c, d) {
  A.sky(c, [[0, '#aee3f5'], [.5, '#d8f3dc'], [1, '#fef9c3']]);
  sun(c, 452, 54, 25);
  cloud(c, 110, 48, .9); cloud(c, 300, 36, .7);
  // distant jungle canopy layers
  ell(c, 40, 210, 150, 90, '#74c69d'); ell(c, 490, 206, 160, 96, '#74c69d');
  ell(c, 264, 176, 200, 70, '#95d5b2');
  // waterfall behind temple right
  poly(c, [[428, 150], [462, 150], [470, 330], [420, 330]], 'rgba(150,220,245,.9)');
  for (let i = 0; i < 4; i++) line(c, 434 + i * 9, 156, 438 + i * 9, 326, 'rgba(255,255,255,.65)', 3);
  ell(c, 446, 338, 44, 12, 'rgba(190,235,250,.9)');
  circ(c, 428, 326, 8, 'rgba(255,255,255,.8)'); circ(c, 462, 322, 10, 'rgba(255,255,255,.7)');
  // stepped pyramid temple
  const cx = 238;
  const tiers = [[330, 336], [272, 292], [214, 248], [158, 204]];
  tiers.forEach(([w, y], i) => {
    rect(c, cx - w / 2, y - 44, w, 44, ['#b8a888', '#c2b294', '#cbbc9e', '#d6c8aa'][i]);
    rect(c, cx - w / 2, y - 44, w, 7, '#9a8a6c');
    for (let bx = cx - w / 2 + 14; bx < cx + w / 2 - 10; bx += 34)
      line(c, bx, y - 36, bx, y - 4, 'rgba(90,75,50,.35)', 2.4);
    line(c, cx - w / 2, y - 20, cx + w / 2, y - 20, 'rgba(90,75,50,.3)', 2.4);
  });
  // central staircase
  poly(c, [[cx - 34, 336], [cx + 34, 336], [cx + 20, 160], [cx - 20, 160]], '#a08c68');
  for (let i = 0; i < 9; i++) { const y = 330 - i * 20, w = 66 - i * 3.4;
    rect(c, cx - w / 2, y - 6, w, 6, '#8a7856'); }
  // shrine on top
  rect(c, cx - 46, 104, 92, 58, '#cbbc9e');
  poly(c, [[cx - 56, 106], [cx + 56, 106], [cx, 66]], '#8a7856');
  rrect(c, cx - 17, 118, 34, 44, 14, '#3a2f22');
  circ(c, cx, 92, 13, d('sundisc') ? '#c0c8d0' : '#f2b63c');
  for (let i = 0; i < 8; i++) { const a = i / 8 * A.TAU;
    line(c, cx + Math.cos(a) * 15, 92 + Math.sin(a) * 15, cx + Math.cos(a) * 21, 92 + Math.sin(a) * 21,
      d('sundisc') ? '#c0c8d0' : '#f2b63c', 3.4); }
  if (d('shrineglow')) { circ(c, cx, 140, 15, 'rgba(255,200,80,.55)'); circ(c, cx, 140, 7, '#ffd94d'); }
  // torches flanking stairs
  for (const tx of [cx - 56, cx + 56]) {
    line(c, tx, 336, tx, 296, '#5b3a22', 6);
    poly(c, [[tx - 8, 298], [tx, 272], [tx + 8, 298]], '#f28c28');
    poly(c, [[tx - 4.4, 298], [tx, 282], [tx + 4.4, 298]], '#ffd94d');
    circ(c, tx, 288, 17, 'rgba(255,170,60,.22)');
  }
  if (d('torch')) { line(c, cx - 56, 336, cx - 56, 296, '#5b3a22', 6);
    rect(c, cx - 66, 286, 20, 12, '#b8a888'); }
  // stone guardian statues
  const statue = (x, flip) => {
    rrect(c, x - 17, 292, 34, 46, 8, '#8f9a8a');
    circ(c, x, 278, 17, '#9aa695');
    poly(c, [[x - 17, 268], [x + 17, 268], [x, 246]], '#7d8a7a');
    circ(c, x - 6 * flip, 278, 3.2, '#2e3a2e'); circ(c, x + 7 * flip, 278, 3.2, '#2e3a2e');
    arc(c, x, 288, 7, .2, Math.PI - .2, '#2e3a2e', 2.6);
    ell(c, x, 316, 11, 13, '#7d8a7a');
    line(c, x - 17, 302, x - 27, 326, '#8f9a8a', 9); line(c, x + 17, 302, x + 27, 326, '#8f9a8a', 9);
  };
  statue(66, 1); statue(410, -1);
  if (d('statuehat')) { ell(c, 66, 248, 22, 6, '#f2d38a'); rrect(c, 52, 230, 28, 18, 6, '#f2d38a'); }
  // vines + moss
  const vine = (x, y, len) => { c.strokeStyle = '#2d6a4f'; c.lineWidth = 3.4; c.beginPath();
    c.moveTo(x, y); c.bezierCurveTo(x - 12, y + len * .35, x + 12, y + len * .65, x - 4, y + len); c.stroke();
    for (let i = 1; i < 5; i++) ell(c, x + (i % 2 ? 8 : -8), y + len * i / 5, 7, 4, '#40916c', i); };
  vine(120, 196, 92); vine(356, 200, 84); vine(196, 108, 60);
  if (!d('vine')) vine(282, 110, 74);
  speckle(c, 71, 60, 80, 170, 400, 336, ['rgba(64,145,108,.5)'], 3);
  // foreground jungle floor + big leaves
  rect(c, 0, 336, W, 60, '#2d6a4f');
  speckle(c, 72, 90, 0, 340, W, 394, ['#40916c', '#1b4332', '#74c69d'], 2.2);
  const bigLeaf = (x, y, s, rot, col) => { c.save(); c.translate(x, y); c.rotate(rot);
    ell(c, 0, -26 * s, 13 * s, 30 * s, col); line(c, 0, 0, 0, -52 * s, 'rgba(0,0,0,.25)', 2.4); c.restore(); };
  bigLeaf(16, 396, 1.3, -.5, '#1b7a4d'); bigLeaf(52, 398, 1.05, -.18, '#2d9d63');
  bigLeaf(512, 396, 1.3, .5, '#1b7a4d'); bigLeaf(476, 398, 1.0, .2, '#2d9d63');
  for (let i = 0; i < 12; i++)
    flower(c, 30 + i * 44, 382 - (i % 3) * 9, .95, ['#ff6b9d', '#ffd166', '#c084fc', '#ff8c42'][i % 4]);
  // parrot on branch top-left
  line(c, 0, 128, 96, 106, '#5b3a22', 7);
  const px = 58, py = 96;
  ell(c, px, py, 15, 21, d('parrot') ? '#3ec6e0' : '#e8483f', .25);
  circ(c, px + 10, py - 22, 11, d('parrot') ? '#3ec6e0' : '#e8483f');
  ell(c, px + 12, py - 20, 7, 8, '#fff7e0');
  poly(c, [[px + 18, py - 24], [px + 30, py - 18], [px + 17, py - 14]], '#f2b63c');
  circ(c, px + 13, py - 24, 2.4, '#222');
  ell(c, px - 4, py + 2, 9, 17, '#2e9dbd', .5);
  poly(c, [[px - 8, py + 18], [px - 20, py + 52], [px - 2, py + 20]], '#4361ee');
  line(c, px + 2, py + 20, px + 2, py + 28, '#8a6b4a', 3);
  // monkey on shrine roof edge
  if (!d('monkey')) {
    const mx2 = 316, my2 = 118;
    ell(c, mx2, my2, 12, 15, '#8a5a3a'); circ(c, mx2, my2 - 20, 11, '#8a5a3a');
    circ(c, mx2 - 11, my2 - 22, 5, '#8a5a3a'); circ(c, mx2 + 11, my2 - 22, 5, '#8a5a3a');
    ell(c, mx2, my2 - 17, 8, 7, '#e8c39a');
    circ(c, mx2 - 3.4, my2 - 21, 1.8, '#222'); circ(c, mx2 + 3.4, my2 - 21, 1.8, '#222');
    arc(c, mx2, my2 - 14, 4, .2, Math.PI - .2, '#7a4a2a', 2);
    arc(c, mx2 + 16, my2 + 8, 13, Math.PI * .9, Math.PI * 2.05, '#8a5a3a', 4.4);
    line(c, mx2 - 10, my2 - 4, mx2 - 22, my2 - 16, '#8a5a3a', 5.4);
    ell(c, mx2, my2 + 4, 7, 9, '#e8c39a');
  }
  // butterflies + snake + frog
  const bfly = (x, y, col) => { ell(c, x - 8, y - 4, 9, 6, col, -.6); ell(c, x + 8, y - 4, 9, 6, col, .6);
    ell(c, x - 7, y + 5, 7, 5, col, .6); ell(c, x + 7, y + 5, 7, 5, col, -.6);
    line(c, x, y - 8, x, y + 9, '#333', 3.4); };
  bfly(150, 140, '#c084fc');
  if (!d('butterfly')) bfly(392, 120, '#ff9f45');
  const snakeCol = d('snake') ? '#e8483f' : '#57b877';
  c.strokeStyle = snakeCol; c.lineWidth = 9; c.lineCap = 'round'; c.beginPath();
  c.moveTo(96, 372); c.bezierCurveTo(126, 352, 150, 384, 182, 366); c.stroke();
  circ(c, 188, 364, 8, snakeCol); circ(c, 190, 361, 2, '#222');
  line(c, 195, 366, 205, 363, '#e03a24', 2.2); line(c, 205, 363, 210, 359, '#e03a24', 2);
  for (let i = 0; i < 4; i++) arc(c, 112 + i * 20, 368 - (i % 2) * 8, 5, 0, A.TAU, 'rgba(255,255,255,.55)', 2.6);
  if (!d('frog')) { ell(c, 452, 360, 15, 11, '#57cc5e'); circ(c, 444, 348, 6, '#57cc5e'); circ(c, 460, 348, 6, '#57cc5e');
    circ(c, 444, 348, 3, '#fff'); circ(c, 460, 348, 3, '#fff');
    circ(c, 444, 348, 1.7, '#222'); circ(c, 460, 348, 1.7, '#222');
    arc(c, 452, 358, 8, .2, Math.PI - .2, '#1b6a2e', 2.4); }
  vignette(c, 'rgba(10,50,30,.18)');
}

/* ------------------------------------------------------------- catalogue */
export const SCENES = [
  { id: 'canal', name: 'Amsterdam Canal', sub: 'houseboats & bicycles', draw: drawCanal, diffs: [
    ['flag', 'the houseboat lost its red flag', 210, 276, 30],
    ['roof', 'a gable roof turned teal', 182, 82, 34],
    ['window', 'one window lit up', 229, 168, 26],
    ['bike', 'the red bicycle turned teal', 78, 350, 38],
    ['duck', 'the duck swam away', 450, 332, 32],
    ['lamp', 'the right lamp switched on', 478, 200, 30],
    ['sign', 'the café became a bar', 398, 208, 34],
    ['apples', 'apples appeared in the tree', 40, 202, 36],
    ['stripe', 'the boat stripe turned gold', 272, 316, 68],
    ['flowers', 'the flower box turned blue', 326, 202, 30],
    ['bird', 'a bird left the sky', 118, 44, 28],
  ]},
  { id: 'reef', name: 'Coral Reef', sub: 'a quiet dive', draw: drawReef, diffs: [
    ['gems', 'gems spilled from the chest', 267, 318, 34],
    ['starfish', 'the starfish turned blue', 120, 380, 28],
    ['octopus', 'the octopus turned turquoise', 108, 282, 42],
    ['school', 'a yellow fish left the school', 104, 122, 30],
    ['angelfish', 'the angelfish vanished', 444, 218, 36],
    ['seahorse', 'the seahorse turned pink', 486, 140, 36],
    ['jellyspots', 'the jellyfish lost its spots', 262, 76, 32],
    ['bubble', 'a big bubble appeared', 372, 262, 26],
    ['anemone', 'the anemone turned gold', 196, 342, 30],
    ['bluefish', 'the blue fish turned pink', 300, 180, 36],
  ]},
  { id: 'library', name: 'The Old Library', sub: 'firelight & first editions', draw: drawLibrary, diffs: [
    ['moon', 'the crescent moon filled in', 292, 82, 32],
    ['curtain', 'the left curtain turned teal', 214, 130, 86],
    ['clock', 'the clock hands moved', 356, 72, 32],
    ['cat', 'the cat left the armchair', 156, 288, 36],
    ['chair', 'the armchair turned teal', 155, 268, 44],
    ['rug', 'the rug turned teal', 264, 366, 92],
    ['bookgap', 'a book went missing', 62, 140, 32],
    ['plant', 'the mantel plant vanished', 268, 228, 30],
    ['lampshade', 'the lampshade turned blue', 342, 250, 32],
    ['globehat', 'the globe got a hat', 452, 234, 34],
  ]},
  { id: 'balloons', name: 'Balloon Festival', sub: 'dawn over the fairground', draw: drawBalloons, diffs: [
    ['hero', 'the big balloon turned blue', 150, 150, 58],
    ['pattern', 'the purple balloon changed pattern', 330, 104, 42],
    ['smallballoon', 'a small balloon drifted off', 508, 72, 32],
    ['birds', 'two birds left the sky', 346, 46, 36],
    ['pennant', 'one pennant turned black', 264, 332, 30],
    ['tentflag', 'a red flag appeared on the tent', 440, 306, 30],
    ['kid', 'the child with a balloon vanished', 268, 336, 40],
    ['blanket', 'the picnic blanket turned blue', 184, 388, 38],
    ['cloud', 'a cloud drifted away', 180, 52, 42],
    ['hub', 'the ferris wheel hub grew red', 356, 292, 28],
  ]},
  { id: 'desert', name: 'Desert Depot', sub: 'last train west', draw: drawDesert, diffs: [
    ['sign', 'the depot sign changed its word', 93, 188, 42],
    ['tower', 'the water tower turned teal', 480, 168, 44],
    ['loco', 'the locomotive turned green', 330, 252, 56],
    ['smoke', 'the smoke turned grey', 338, 158, 40],
    ['signal', 'the signal light flipped', 492, 256, 30],
    ['cactusflower', 'the cactus bloomed pink', 40, 314, 32],
    ['luggage', 'the luggage disappeared', 218, 350, 38],
    ['tumbleweed', 'the tumbleweed rolled over', 312, 374, 38],
    ['vulturehat', 'the vulture got a hat', 314, 56, 30],
  ]},
  { id: 'lighthouse', name: 'Lighthouse Coast', sub: 'snow, sea & one seal', draw: drawLighthouse, diffs: [
    ['stripes', 'the lighthouse stripes turned teal', 118, 178, 46],
    ['lhwindow', 'a lighthouse window lit up', 118, 206, 28],
    ['shooting', 'the shooting star vanished', 146, 56, 38],
    ['wreath', 'the door wreath disappeared', 225, 306, 26],
    ['smoke', 'extra chimney smoke appeared', 252, 230, 32],
    ['nose', 'the snowman nose flipped sides', 150, 324, 30],
    ['scarf', 'the snowman scarf turned teal', 150, 336, 30],
    ['sail', 'the boat sail turned gold', 372, 262, 38],
    ['boatflag', 'the boat flag vanished', 364, 240, 28],
    ['seal', 'the seal slipped away', 488, 364, 38],
  ]},
  { id: 'temple', name: 'Jungle Temple', sub: 'vines & old stone', draw: drawTemple, diffs: [
    ['sundisc', 'the sun disc turned silver', 238, 92, 34],
    ['shrineglow', 'a glow appeared in the shrine', 238, 140, 30],
    ['torch', 'the left torch went out', 182, 288, 34],
    ['statuehat', 'a guardian got a straw hat', 66, 240, 36],
    ['vine', 'a vine disappeared', 282, 146, 36],
    ['parrot', 'the parrot turned turquoise', 62, 92, 40],
    ['monkey', 'the monkey wandered off', 316, 108, 36],
    ['butterfly', 'the orange butterfly vanished', 392, 120, 30],
    ['snake', 'the snake turned red', 142, 368, 44],
    ['frog', 'the frog hopped away', 452, 356, 30],
  ]},
].map(s => ({ ...s, diffs: s.diffs.map(([id, label, x, y, r]) => ({ id, label, x, y, r })) }));

export function drawScene(c, scene, variantIds) {
  const set = variantIds instanceof Set ? variantIds : new Set(variantIds || []);
  scene.draw(c, id => set.has(id));
}
export const twinIds = scene => new Set(scene.diffs.map(d => d.id));
