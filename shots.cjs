// Capture the four staged screenshots (shots.json) at 1280x720 with a
// headless Chrome, then squeeze each JPEG under 240 KB via Pillow.
// Usage: node shots.cjs [chrome-binary]
const { spawn, spawnSync } = require('node:child_process');
const { readFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');
const os = require('node:os');

const here = __dirname;
const chrome = process.argv[2] || join(os.homedir(),
  '.cache/puppeteer/chrome/linux-158.0.8127.91/chrome-linux64/chrome');
const port = 8419;
const shots = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8'));
mkdirSync(join(here, 'screenshots'), { recursive: true });

const server = spawn('node', [join(here, 'serve.ts'), String(port)], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  await sleep(700);
  for (const shot of shots) {
    const png = join(os.tmpdir(), 'sg-' + shot.name.replace(/\.jpg$/, '.png'));
    const url = `http://localhost:${port}/${shot.query}`;
    const res = spawnSync(chrome, [
      '--headless=new', '--disable-gpu', '--no-sandbox', '--hide-scrollbars',
      '--force-device-scale-factor=1', '--window-size=1280,720',
      '--virtual-time-budget=3500', `--screenshot=${png}`, url,
    ], { encoding: 'utf8', timeout: 60000 });
    if (res.status !== 0) { console.error(shot.name, 'chrome failed', res.stderr); continue; }
    const jpg = join(here, 'screenshots', shot.name);
    const py = spawnSync('python3', ['-c', `
from PIL import Image
import sys
im = Image.open(sys.argv[1]).convert('RGB')
assert im.size == (1280, 720), im.size
q = 88
while True:
    im.save(sys.argv[2], quality=q, optimize=True)
    import os
    if os.path.getsize(sys.argv[2]) <= 240 * 1024 or q <= 40: break
    q -= 8
print(sys.argv[2], im.size, 'q', q)
`, png, jpg], { encoding: 'utf8' });
    console.log(py.stdout.trim() || py.stderr.trim());
  }
  server.kill();
})();
