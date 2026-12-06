// Bramble & the Borrowed Moon — boot and the animation loop.
// One job only: start the canvas, wire input and audio, and repaint every frame.
// A ?shot= name freezes the game in a photographed state for screenshots.

import { VIEW } from './config.js';
import { freshState } from './state.js';
import { render } from './render.js';
import { attachInput, cursorVerb } from './input.js';
import { SHOT_CLOCK, shotState } from './shots.js';
import { startPad } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

function fitCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = VIEW.w * dpr;
  canvas.height = VIEW.h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const frozen = shotName ? shotState(shotName) : null;
const state = frozen ?? freshState();
const clockBase = frozen ? (SHOT_CLOCK[shotName] ?? 1200) : 0;

fitCanvas();
window.addEventListener('resize', fitCanvas);
const input = attachInput(canvas, state, () => performance.now());

// First click anywhere wakes the soft pad; it stays quiet until then.
window.addEventListener('pointerdown', () => startPad(), { once: true });

let lastDialogue = '';
function frame(now) {
  const t = frozen ? clockBase : now;
  render(ctx, state, t, input.getHover());
  drawCursorLabel(t);
  if (state.dialogue.text !== lastDialogue) {
    lastDialogue = state.dialogue.text;
    status.textContent = `${state.dialogue.who}: ${state.dialogue.text}`;
  }
  requestAnimationFrame(frame);
}

function drawCursorLabel(now) {
  if (frozen) return;
  const mouse = input.getMouse();
  const verb = cursorVerb(state, mouse.x, mouse.y);
  if (!verb) return;
  ctx.save();
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(verb).width + 24;
  const x = Math.min(Math.max(mouse.x + 18, 8), VIEW.w - w - 8);
  const y = Math.min(mouse.y + 20, VIEW.h - 34);
  ctx.fillStyle = 'rgba(24, 16, 36, 0.92)';
  ctx.strokeStyle = '#e8c37a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 26, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#f6ead0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(verb, x + w / 2, y + 14);
  ctx.restore();
}

requestAnimationFrame(frame);
