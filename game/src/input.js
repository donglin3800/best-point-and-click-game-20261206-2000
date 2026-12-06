// Bramble & the Borrowed Moon — mouse, keyboard and the cursor's voice.
// One job only: turning pointer and key events into game actions, and telling the
// player what a click will do before they make it (the cursor label).

import { HOTSPOTS } from './config.js';
import { actOnHotspot, actOnInventory } from './state.js';
import { hitSlot } from './inventory.js';
import { playClick, playPickup, playUnlock, playWin, toggleMute } from './audio.js';

export function hotspotAt(px, py) {
  return HOTSPOTS.find((h) => (px - h.x) ** 2 + (py - h.y) ** 2 <= h.r ** 2) ?? null;
}

// The verb the cursor shows: what this click would do, in plain words.
export function cursorVerb(state, px, py) {
  const slot = hitSlot(state, px, py);
  if (slot) return state.selected === slot ? 'Put it back' : `Take the ${slot}`;
  const hot = hotspotAt(px, py);
  if (!hot) return null;
  if (state.selected) return `Use ${state.selected} on ${hot.label}`;
  return hot.verb;
}

export function attachInput(canvas, state, getNow) {
  let hover = null;
  let mouse = { x: -100, y: -100 };

  function toGame(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * 1280,
      y: ((e.clientY - rect.top) / rect.height) * 800,
    };
  }

  canvas.addEventListener('mousemove', (e) => {
    mouse = toGame(e);
    hover = hotspotAt(mouse.x, mouse.y)?.id ?? null;
    canvas.style.cursor = hover || hitSlot(state, mouse.x, mouse.y) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (e) => {
    const p = toGame(e);
    const slot = hitSlot(state, p.x, p.y);
    if (slot) {
      const was = state.selected;
      actOnInventory(state, slot);
      if (state.selected && state.selected !== was) playPickup();
      else playClick();
      return;
    }
    const hot = hotspotAt(p.x, p.y);
    if (hot) {
      const before = state.stepsDone;
      actOnHotspot(state, hot.id);
      state.sparkles.push({ x: p.x, y: p.y, born: getNow(), life: 700 });
      if (state.delivered) playWin();
      else if (state.stepsDone > before) playUnlock();
      else playClick();
      return;
    }
    state.sparkles.push({ x: p.x, y: p.y, born: getNow(), life: 500 });
    playClick();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'm' || e.key === 'M') toggleMute();
    if (e.key === 'Escape') state.selected = null;
  });

  return {
    getHover: () => hover,
    getMouse: () => mouse,
  };
}
