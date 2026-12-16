// WebAudio synth SFX — every sound is generated, nothing is loaded.
let ctx = null, muted = false;
function ac() {
  if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { return null; } }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', gain = 0.16, slideTo = null) {
  const a = ac(); if (!a || muted) return;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, a.currentTime + t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, a.currentTime + t0);
  g.gain.linearRampToValueAtTime(gain, a.currentTime + t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + t0 + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + t0); o.stop(a.currentTime + t0 + dur + 0.05);
}
const LADDER = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5, 1568, 1760, 2093];
export const sfx = {
  get muted() { return muted; },
  toggleMute() { muted = !muted; if (!muted) tone(660, 0, 0.12, 'triangle', 0.1); return muted; },
  find(streak = 0) {
    const base = LADDER[Math.min(streak, LADDER.length - 1)];
    tone(base, 0, 0.28, 'triangle', 0.18);
    tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
    tone(base * 2, 0.14, 0.3, 'sine', 0.07);
  },
  mistake() { tone(160, 0, 0.22, 'sawtooth', 0.09, 90); tone(118, 0.02, 0.2, 'square', 0.05, 80); },
  hint() { tone(988, 0, 0.16, 'sine', 0.1); tone(1319, 0.1, 0.22, 'sine', 0.1); },
  tick() { tone(1200, 0, 0.05, 'square', 0.035); },
  click() { tone(440, 0, 0.07, 'triangle', 0.07); },
  win() { [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5].forEach((f, i) =>
    tone(f, i * 0.13, 0.42, 'triangle', 0.16)); },
  lose() { [392, 349.23, 311.13, 261.63].forEach((f, i) => tone(f, i * 0.2, 0.4, 'triangle', 0.13)); },
};
