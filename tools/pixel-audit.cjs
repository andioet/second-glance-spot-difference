// Pixel-diff audit: renders every scene in headless Chrome as original vs
// each single-difference variant, and proves (a) pixels change inside the
// difference's hit circle and (b) almost nothing changes outside it.
// Usage: node tools/pixel-audit.cjs [chrome-binary]
const { spawn, spawnSync } = require('node:child_process');
const { writeFileSync, unlinkSync } = require('node:fs');
const { join } = require('node:path');
const os = require('node:os');

const here = join(__dirname, '..');
const chrome = process.argv[2] || join(os.homedir(),
  '.cache/puppeteer/chrome/linux-158.0.8127.91/chrome-linux64/chrome');
const page = join(here, 'game', '__audit.html');

writeFileSync(page, `<!doctype html><meta charset="utf-8"><pre id="out">running</pre>
<script type="module">
import { SCENES, drawScene } from './src/scenes.js';
const W = 528, H = 396;
function render(scene, ids) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  drawScene(cv.getContext('2d'), scene, new Set(ids));
  return cv.getContext('2d').getImageData(0, 0, W, H).data;
}
const lines = []; let failures = 0;
for (const scene of SCENES) {
  const base = render(scene, []);
  for (const df of scene.diffs) {
    const twin = render(scene, [df.id]);
    let inside = 0, outside = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const delta = Math.abs(base[i] - twin[i]) + Math.abs(base[i+1] - twin[i+1]) + Math.abs(base[i+2] - twin[i+2]);
      if (delta > 24) {
        if (Math.hypot(x - df.x, y - df.y) <= Math.max(df.r, 30)) inside++; else outside++;
      }
    }
    const ok = inside >= 60 && outside <= Math.max(400, inside * 0.6);
    if (!ok) failures++;
    lines.push((ok ? 'OK  ' : 'FAIL') + ' ' + scene.id + '/' + df.id +
      ' inside=' + inside + ' outside=' + outside + ' — ' + df.label);
  }
}
lines.push('TOTAL ' + lines.length + ' differences, ' + failures + ' failures');
document.getElementById('out').textContent = lines.join('\\n');
</script>`);

const port = 8420;
const server = spawn('node', [join(here, 'serve.ts'), String(port)], { stdio: 'ignore' });
setTimeout(() => {
  const res = spawnSync(chrome, [
    '--headless=new', '--disable-gpu', '--no-sandbox',
    '--virtual-time-budget=20000', '--dump-dom',
    `http://localhost:${port}/__audit.html`,
  ], { encoding: 'utf8', timeout: 90000, maxBuffer: 4 * 1024 * 1024 });
  server.kill();
  try { unlinkSync(page); } catch {}
  const m = res.stdout.match(/<pre id="out">([\s\S]*?)<\/pre>/);
  console.log(m ? m[1] : 'AUDIT PAGE FAILED\n' + res.stderr);
  process.exit(m && !m[1].includes('FAIL') ? 0 : 1);
}, 700);
