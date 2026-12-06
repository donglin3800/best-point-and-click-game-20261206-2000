// Bramble & the Borrowed Moon — deterministic screenshot states.
// One job only: the four named states the maker photographs (?shot=start|play|tea|win).
// Each is a real game state, reachable by playing, frozen at a fixed clock so the
// fireflies, the lantern flicker and the owl's blink render the same every time.

import { DIALOGUE, ITEMS } from './config.js';
import { freshState } from './state.js';

export const SHOT_CLOCK = { start: 1200, play: 3400, tea: 5600, win: 7800 };

export function shotState(name) {
  const s = freshState();
  switch (name) {
    case 'play': {
      s.lanternLit = true;
      s.drawerOpen = true;
      s.inventory = [ITEMS.letter.id, ITEMS.stamp.id];
      s.stepsDone = 2;
      s.dialogue = DIALOGUE.drawerOpen;
      return s;
    }
    case 'tea': {
      s.lanternLit = true;
      s.drawerOpen = true;
      s.teaBrewed = true;
      s.letterStamped = true;
      s.inventory = [ITEMS.stampedLetter.id, ITEMS.tea.id];
      s.stepsDone = 3;
      s.dialogue = DIALOGUE.owlStamp;
      return s;
    }
    case 'win': {
      s.lanternLit = true;
      s.drawerOpen = true;
      s.teaBrewed = true;
      s.letterStamped = true;
      s.delivered = true;
      s.inventory = [ITEMS.stampedLetter.id, ITEMS.tea.id];
      s.stepsDone = 4;
      s.dialogue = DIALOGUE.win;
      return s;
    }
    case 'start':
    default:
      return s;
  }
}
