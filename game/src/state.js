// Bramble & the Borrowed Moon — game state and the puzzle chain.
// One job only: what is true about the night, and what each action changes.
// The renderer and the dialogue read this; they never mutate it directly.

import { DIALOGUE, ITEMS } from './config.js';

export function freshState() {
  return {
    lanternLit: false,
    drawerOpen: false,
    teaBrewed: false,
    letterStamped: false,
    delivered: false,
    selected: null, // inventory item id currently held in the paw, or null
    inventory: [ITEMS.letter.id, ITEMS.key.id],
    dialogue: DIALOGUE.intro,
    sparkles: [], // {x, y, born, life} — click feedback, drawn by the renderer
    stepsDone: 0,
    message: '',
  };
}

export function inventoryItems(state) {
  return state.inventory.map((id) => Object.values(ITEMS).find((it) => it.id === id));
}

// The three puzzle beats, in story order. Each returns the dialogue line it earns.
export function actOnHotspot(state, hotspotId) {
  const say = (line) => { state.dialogue = line; };
  switch (hotspotId) {
    case 'lantern': {
      if (state.lanternLit) { say(DIALOGUE.lanternLit); return; }
      state.lanternLit = true;
      state.stepsDone += 1;
      say(DIALOGUE.lanternLit);
      return;
    }
    case 'drawer': {
      if (state.drawerOpen) { say(DIALOGUE.drawerOpen); return; }
      if (state.selected === ITEMS.key.id) {
        state.drawerOpen = true;
        state.stepsDone += 1;
        state.inventory = state.inventory.filter((id) => id !== ITEMS.key.id);
        state.inventory.push(ITEMS.stamp.id);
        state.selected = null;
        say(DIALOGUE.drawerOpen);
        return;
      }
      say(state.inventory.includes(ITEMS.key.id) ? DIALOGUE.drawerNeedKey : DIALOGUE.drawerLocked);
      return;
    }
    case 'kettle': {
      if (state.teaBrewed) { say(DIALOGUE.teaBrewed); return; }
      if (!state.lanternLit) { say(DIALOGUE.kettleCold); return; }
      state.teaBrewed = true;
      state.stepsDone += 1;
      if (!state.inventory.includes(ITEMS.tea.id)) state.inventory.push(ITEMS.tea.id);
      // The satchel holds two things at a time: the stamp rests in the drawer now.
      if (state.inventory.length > 2) {
        state.inventory = state.inventory.filter((id) => id !== ITEMS.stamp.id);
      }
      say(DIALOGUE.teaBrewed);
      return;
    }
    case 'owl': {
      if (state.delivered) { say(DIALOGUE.win); return; }
      if (!state.letterStamped) { say(DIALOGUE.owlAsleep); return; }
      if (state.selected === ITEMS.tea.id) {
        // Hoot drinks, the cup stays in the satchel: the win shot keeps two objects.
        state.selected = null;
        state.delivered = true;
        state.stepsDone += 1;
        say(DIALOGUE.owlWin);
        return;
      }
      if (!state.teaBrewed) { say(DIALOGUE.owlStamp); return; }
      say(DIALOGUE.owlTea);
      return;
    }
    case 'window': {
      say(DIALOGUE.windowLook);
      return;
    }
    default:
      return;
  }
}

// Using one inventory item on another: the stamp belongs on the letter.
export function actOnInventory(state, itemId) {
  if (state.selected && state.selected !== itemId) {
    const pair = [state.selected, itemId].sort().join('+');
    if (pair === 'letter+stamp' && !state.letterStamped) {
      state.letterStamped = true;
      state.stepsDone += 1;
      state.inventory = state.inventory.map((id) => (id === ITEMS.letter.id ? ITEMS.stampedLetter.id : id));
      state.inventory = state.inventory.filter((id) => id !== ITEMS.stamp.id);
      state.selected = null;
      state.dialogue = DIALOGUE.stampOnLetter;
      return;
    }
    state.selected = itemId;
    return;
  }
  state.selected = state.selected === itemId ? null : itemId;
  if (state.selected === ITEMS.stamp.id && !state.letterStamped) state.dialogue = DIALOGUE.stampHint;
}

export function objectiveLine(state) {
  if (state.delivered) return 'Delivered before dawn — the moon rises on time.';
  if (state.letterStamped && state.teaBrewed) return 'Give the moon tea to Hoot, then hand him the letter.';
  if (state.letterStamped) return 'Hoot is sleepy — brew moon tea at the kettle.';
  if (state.drawerOpen) return 'Stamp the Moon Letter with the Star Stamp.';
  if (state.lanternLit) return 'Unlock the drawer with the Brass Key.';
  return 'Light the Brass Lantern, then unlock the drawer.';
}
