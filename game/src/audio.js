// Bramble & the Borrowed Moon — tiny synthesized sounds.
// One job only: WebAudio chimes and a soft pad, made from oscillators, no audio files.
// Everything here is original; nothing is sampled or copied.

let audioCtx = null;
let muted = false;
let padNodes = null;

export function isMuted() { return muted; }

export function toggleMute() {
  muted = !muted;
  if (muted) stopPad();
  return muted;
}

function ctx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function blip(freq, dur, type, gainValue, when = 0) {
  if (muted) return;
  try {
    const ac = ctx();
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, ac.currentTime + when);
    gain.gain.linearRampToValueAtTime(gainValue, ac.currentTime + when + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + when + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(ac.currentTime + when);
    osc.stop(ac.currentTime + when + dur + 0.05);
  } catch { /* audio is a garnish; a silent browser still plays the game */ }
}

export function playClick() { blip(660, 0.12, 'sine', 0.08); }
export function playPickup() { blip(523, 0.14, 'triangle', 0.09); blip(784, 0.2, 'triangle', 0.09, 0.08); }
export function playUnlock() { blip(392, 0.12, 'square', 0.05); blip(587, 0.18, 'triangle', 0.08, 0.1); }
export function playWin() {
  [523, 659, 784, 1047].forEach((f, i) => blip(f, 0.35, 'triangle', 0.09, i * 0.12));
}

export function startPad() {
  if (muted || padNodes) return;
  try {
    const ac = ctx();
    const gain = ac.createGain();
    gain.gain.value = 0.03;
    gain.connect(ac.destination);
    padNodes = [220, 277, 330].map((f) => {
      const osc = ac.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      osc.connect(gain);
      osc.start();
      return osc;
    });
  } catch { padNodes = null; }
}

export function stopPad() {
  if (!padNodes) return;
  try { padNodes.forEach((o) => o.stop()); } catch { /* already stopped */ }
  padNodes = null;
}
