// Deterministic staging for screenshots: ?shot=cover|reef|menu|complete
// Each mode drops the game into a rich mid-play (or finished) state so a
// single frame tells the whole story.
import { G, scene, applyFind } from './state.js';
import { noteFound } from './render.js';

function preFind(n) {
  scene().diffs.slice(0, n).forEach(df => { applyFind(df); noteFound(df.id); });
  G.particles = []; // keep the staged frame clean
}
export function applyShot(api) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return false;
  if (shot === 'cover') {
    api.start(3, 'classic');           // Balloon Festival — the colour shot
    preFind(4);
    G.timeLeft = 151; G.elapsed = 89; G.mistakes = 1;
    G.toast = 'Four spotted — six still hiding. The big balloon changed colour!';
    G.reticle = { x: 330, y: 104, active: true };
  } else if (shot === 'reef') {
    api.start(1, 'classic');           // Coral Reef mid-dive
    preFind(3);
    G.timeLeft = 178; G.elapsed = 62;
    G.toast = 'The octopus turned turquoise. What else moved down here?';
    G.loupe = true;
    G.mouse = { panel: 1, x: 176, y: 108, inside: true };
  } else if (shot === 'menu') {
    api.start(0, 'classic');
    G.save.unlocked = 7;
    G.save.best = { canal: { score: 2480, stars: 3 }, reef: { score: 1900, stars: 2 },
                    library: { score: 1620, stars: 2 } };
    api.showMenu();
  } else if (shot === 'complete') {
    api.start(0, 'classic');           // Amsterdam Canal, finished
    preFind(scene().diffs.length);
    G.timeLeft = 96; G.elapsed = 144; G.mistakes = 1; G.hintsUsed = 1;
    api.finishWin(true);
  } else return false;
  return true;
}
