// Bramble & the Borrowed Moon — shared constants: palette, layout and hotspot data.
// One job only: everything visual or textual that the other modules need lives here,
// so tuning the look never touches the puzzle logic or the renderer.

export const VIEW = { w: 1280, h: 800 };

export const PALETTE = {
  skyTop: '#1b2f55',
  skyMid: '#3a4a7a',
  skyLow: '#7a5a8a',
  duskBand: '#e8a06a',
  moon: '#ffe9b0',
  moonGlow: '#ffdf8e',
  pineDark: '#16283a',
  pineMid: '#1e3a2e',
  hillFar: '#2c4a44',
  hillNear: '#3c5a3c',
  grass: '#4a7a44',
  cottageWall: '#f2d8a7',
  cottageTrim: '#b06a3b',
  roofCap: '#c94f3d',
  roofSpot: '#f6e3c2',
  windowWarm: '#ffd97a',
  pathStone: '#cbb693',
  dialogueBg: '#241a2e',
  dialogueEdge: '#e8c37a',
  inventoryBg: '#1e1426',
  gold: '#e8c37a',
  cream: '#f6ead0',
  ink: '#241a2e',
};

export const ITEMS = {
  letter: { id: 'letter', name: 'Moon Letter', short: 'Letter', color: '#f6ead0', glyph: '✉' },
  key: { id: 'key', name: 'Brass Key', short: 'Key', color: '#e8c37a', glyph: '⚿' },
  stamp: { id: 'stamp', name: 'Star Stamp', short: 'Stamp', color: '#9fd8ff', glyph: '✦' },
  tea: { id: 'tea', name: 'Moon Tea', short: 'Tea', color: '#c9a86a', glyph: '☕' },
  stampedLetter: { id: 'stampedLetter', name: 'Stamped Letter', short: 'Letter ✦', color: '#ffe9b0', glyph: '✉' },
};

// Hotspots: id, label, verb shown by the cursor, circle on the scene, what it does.
export const HOTSPOTS = [
  { id: 'lantern', label: 'Brass Lantern', verb: 'Light the lantern', x: 218, y: 300, r: 46 },
  { id: 'drawer', label: 'Locked Drawer', verb: 'Unlock the drawer', x: 770, y: 475, r: 50 },
  { id: 'kettle', label: 'Copper Kettle', verb: 'Brew moon tea', x: 872, y: 430, r: 44 },
  { id: 'owl', label: 'Owl Postmaster', verb: 'Talk to Hoot', x: 1062, y: 268, r: 62 },
  { id: 'window', label: 'Moon Window', verb: 'Look at the moon', x: 520, y: 330, r: 40 },
];

export const DIALOGUE = {
  intro: { who: 'Bramble', text: 'The moon is late, the letter is unwritten in stars, and Hoot is asleep again. Tonight I deliver it myself.' },
  lanternDark: { who: 'Bramble', text: 'The lantern is cold. A postman mouse needs light before he needs luck.' },
  lanternLit: { who: 'Bramble', text: 'Light! The fireflies wake, and the whole hollow smells of warm honey.' },
  drawerLocked: { who: 'Bramble', text: 'Locked tight. The brass key in my satchel was made for exactly this drawer.' },
  drawerNeedKey: { who: 'Bramble', text: 'It will not budge without the brass key. Keys first, then stamps.' },
  drawerOpen: { who: 'Bramble', text: 'The Star Stamp! With this, a letter can fly on moonlight.' },
  stampOnLetter: { who: 'Bramble', text: 'Stamped in starlight. Now the letter is real sky-mail.' },
  stampHint: { who: 'Bramble', text: 'The stamp belongs on the letter, not on my paw. Select the stamp, then the letter.' },
  kettleCold: { who: 'Bramble', text: 'The kettle is cold. It only sings once the lantern is lit.' },
  teaBrewed: { who: 'Bramble', text: 'Moon tea, steaming. One cup for a sleepy owl, and the night is ours.' },
  owlAsleep: { who: 'Hoot', text: 'Zzz… no stamp, no sky-mail… come back when the letter wears stars…' },
  owlStamp: { who: 'Hoot', text: 'A stamped letter! But my wings are asleep… a cup of moon tea would wake them.' },
  owlTea: { who: 'Hoot', text: 'Ahh — warm tea, warm wings! Give me the letter, little postman.' },
  owlWin: { who: 'Hoot', text: 'Delivered before dawn! The moon will rise on time because of you.' },
  windowLook: { who: 'Bramble', text: 'The borrowed moon hangs low, waiting for someone to carry its light home.' },
  win: { who: 'Bramble', text: 'Delivered! The moon rises, the hollow glows, and every window wakes up gold.' },
};
