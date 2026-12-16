// Second Glance — tuning constants and mode definitions.
export const W = 528;            // panel width  (scene units)
export const H = 396;            // panel height (scene units)
export const SAVE_KEY = 'second-glance-save-v1';

export const MODES = {
  relaxed: { id: 'relaxed', name: 'Relaxed', seconds: 0,   points: 1, blurb: 'No clock. Tea optional.' },
  classic: { id: 'classic', name: 'Classic', seconds: 240, points: 1, blurb: 'Four minutes on the clock.' },
  blitz:   { id: 'blitz',   name: 'Blitz',   seconds: 100, points: 2, blurb: '100 seconds, double points.' },
};

export const SCORE = {
  find: 200,          // base points per difference
  streakStep: 40,     // extra per current streak level
  mistake: -60,
  mistakeSeconds: 5,  // time shaved off in timed modes
  hint: -150,
  hintCooldownMs: 6000,
  maxHints: 3,
};

export const PALETTE = {
  ring: '#19c37d', ringEdge: '#ffffff', hint: '#ffb02e',
  bad: '#e03a24', reticle: '#ffcf3f',
};
