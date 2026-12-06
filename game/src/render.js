// Bramble & the Borrowed Moon — the painted scene.
// One job only: turning the state into a picture. Every brush stroke lives here:
// sky, moon, pines, mushroom cottage, Bramble the mouse, Hoot the owl, hotspots,
// the top bar and the fireflies. No puzzle logic, no input handling.

import { HOTSPOTS, PALETTE, VIEW } from './config.js';
import { drawDialogue } from './dialogue.js';
import { drawInventory } from './inventory.js';
import { objectiveLine } from './state.js';

// Deterministic pseudo-random so screenshots are stable for a given seed.
export function mulberry(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const STARS = (() => {
  const rnd = mulberry(20261206);
  return Array.from({ length: 90 }, () => ({ x: rnd() * VIEW.w, y: rnd() * 300, r: 0.6 + rnd() * 1.6, tw: rnd() * Math.PI * 2 }));
})();

const FIREFLIES = (() => {
  const rnd = mulberry(77);
  return Array.from({ length: 26 }, () => ({ x: 60 + rnd() * 1160, y: 300 + rnd() * 230, r: 1.5 + rnd() * 2, p: rnd() * Math.PI * 2, s: 0.4 + rnd() * 0.8 }));
})();

function ellipse(ctx, x, y, rx, ry) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function pine(ctx, x, base, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, base - h);
  ctx.lineTo(x - h * 0.28, base);
  ctx.lineTo(x + h * 0.28, base);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 4, base - 6, 8, 10);
}

function drawSky(ctx, state, now) {
  const g = ctx.createLinearGradient(0, 0, 0, 560);
  g.addColorStop(0, PALETTE.skyTop);
  g.addColorStop(0.55, PALETTE.skyMid);
  g.addColorStop(0.85, PALETTE.skyLow);
  g.addColorStop(1, PALETTE.duskBand);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW.w, 564);
  for (const s of STARS) {
    ctx.globalAlpha = 0.35 + 0.45 * Math.abs(Math.sin(now / 900 + s.tw));
    ctx.fillStyle = '#fff6d8';
    ellipse(ctx, s.x, s.y, s.r, s.r);
  }
  ctx.globalAlpha = 1;
  // The borrowed moon, low and huge.
  const mx = 1150, my = 125, mr = state.delivered ? 82 : 62;
  const glow = ctx.createRadialGradient(mx, my, mr * 0.4, mx, my, mr * 2.6);
  glow.addColorStop(0, 'rgba(255, 223, 142, 0.55)');
  glow.addColorStop(1, 'rgba(255, 223, 142, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(mx - 260, my - 260, 520, 520);
  ctx.fillStyle = PALETTE.moon;
  ellipse(ctx, mx, my, mr, mr);
  ctx.fillStyle = 'rgba(214, 164, 90, 0.5)';
  ellipse(ctx, mx - 22, my - 14, 12, 9);
  ellipse(ctx, mx + 18, my + 20, 16, 11);
  ellipse(ctx, mx + 26, my - 24, 8, 6);
}

function drawHills(ctx) {
  ctx.fillStyle = PALETTE.hillFar;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(320, 330, 640, 410);
  ctx.quadraticCurveTo(960, 470, 1280, 380);
  ctx.lineTo(1280, 564);
  ctx.lineTo(0, 564);
  ctx.closePath();
  ctx.fill();
  for (const [x, h] of [[80, 150], [150, 190], [1180, 170], [1240, 130]]) pine(ctx, x, 470, h, PALETTE.pineDark);
  ctx.fillStyle = PALETTE.hillNear;
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.quadraticCurveTo(400, 420, 760, 480);
  ctx.quadraticCurveTo(1060, 520, 1280, 460);
  ctx.lineTo(1280, 564);
  ctx.lineTo(0, 564);
  ctx.closePath();
  ctx.fill();
  for (const [x, h] of [[40, 110], [1220, 120]]) pine(ctx, x, 520, h, PALETTE.pineMid);
}

function drawCottage(ctx, state, now) {
  // Mushroom-cap roof cottage, the focal point of the scene.
  const cx = 640;
  ctx.fillStyle = PALETTE.cottageWall;
  ctx.beginPath();
  ctx.roundRect(cx - 190, 330, 380, 200, 18);
  ctx.fill();
  ctx.strokeStyle = PALETTE.cottageTrim;
  ctx.lineWidth = 4;
  ctx.stroke();
  // Roof: a big red mushroom cap.
  ctx.fillStyle = PALETTE.roofCap;
  ctx.beginPath();
  ctx.moveTo(cx - 230, 340);
  ctx.quadraticCurveTo(cx - 210, 220, cx, 205);
  ctx.quadraticCurveTo(cx + 210, 220, cx + 230, 340);
  ctx.quadraticCurveTo(cx, 372, cx - 230, 340);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.roofSpot;
  ellipse(ctx, cx - 120, 268, 26, 18);
  ellipse(ctx, cx + 40, 240, 32, 22);
  ellipse(ctx, cx + 140, 288, 20, 14);
  ellipse(ctx, cx - 30, 300, 14, 10);
  // Chimney with drifting smoke.
  ctx.fillStyle = '#8a5a3b';
  ctx.fillRect(cx + 130, 210, 34, 70);
  ctx.fillStyle = 'rgba(246, 234, 208, 0.5)';
  const drift = Math.sin(now / 700) * 8;
  ellipse(ctx, cx + 150 + drift, 190, 12, 8);
  ellipse(ctx, cx + 158 + drift, 168, 9, 6);
  // Round moon window, warm when the lantern is lit.
  ctx.fillStyle = state.lanternLit ? PALETTE.windowWarm : '#5a4a6a';
  ellipse(ctx, cx - 120, 330, 40, 40);
  ctx.strokeStyle = PALETTE.cottageTrim;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(cx - 120, 330, 40, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(cx - 160, 330); ctx.lineTo(cx - 80, 330);
  ctx.moveTo(cx - 120, 290); ctx.lineTo(cx - 120, 370);
  ctx.stroke();
  // Door.
  ctx.fillStyle = '#7a4a2b';
  ctx.beginPath();
  ctx.roundRect(cx - 42, 400, 84, 130, 30);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ellipse(ctx, cx + 26, 470, 6, 6);
  // The locked drawer — a little brass chest on the porch, clear of the door.
  const dx = 770, dy = 490;
  ctx.fillStyle = state.drawerOpen ? '#a8763e' : '#6a4a2b';
  ctx.beginPath();
  ctx.roundRect(dx - 58, dy - 26, 116, 52, 8);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(232, 195, 122, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(dx - 58, dy); ctx.lineTo(dx + 58, dy);
  ctx.stroke();
  if (state.drawerOpen) {
    ctx.fillStyle = '#2c1e33';
    ctx.fillRect(dx - 50, dy - 52, 100, 28);
    ctx.fillStyle = '#9fd8ff';
    ctx.font = '20px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', dx, dy - 30);
  } else {
    // Gold keyhole: a circle with a slot, never an emoji.
    ctx.fillStyle = PALETTE.gold;
    ellipse(ctx, dx, dy - 4, 7, 7);
    ctx.fillRect(dx - 3, dy - 2, 6, 12);
  }
  // Copper kettle steaming on the sill table.
  const kx = 872, ky = 430;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(kx - 52, ky + 18, 104, 10);
  ctx.fillStyle = '#c97e3f';
  ellipse(ctx, kx, ky, 34, 26);
  ctx.beginPath();
  ctx.moveTo(kx - 30, ky - 10); ctx.lineTo(kx - 52, ky - 28); ctx.lineTo(kx - 40, ky - 28); ctx.lineTo(kx - 22, ky - 12);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5a2b';
  ctx.fillRect(kx - 6, ky - 34, 12, 12);
  if (state.teaBrewed || state.lanternLit) {
    ctx.fillStyle = 'rgba(246, 234, 208, 0.6)';
    ellipse(ctx, kx + Math.sin(now / 600) * 4, ky - 44, 7, 5);
    ellipse(ctx, kx + 6, ky - 58, 5, 4);
  }
}

function drawLantern(ctx, state, now) {
  const x = 218, y = 300;
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x, 530); ctx.lineTo(x, y - 10);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 10); ctx.lineTo(x + 26, y - 10);
  ctx.stroke();
  const flick = state.lanternLit ? 0.85 + 0.15 * Math.sin(now / 180) : 0;
  if (state.lanternLit) {
    const glow = ctx.createRadialGradient(x, y + 22, 6, x, y + 22, 110);
    glow.addColorStop(0, `rgba(255, 217, 122, ${0.55 * flick})`);
    glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 110, y - 90, 220, 220);
  }
  ctx.fillStyle = '#2c1e33';
  ctx.beginPath();
  ctx.roundRect(x - 22, y, 44, 52, 8);
  ctx.fill();
  ctx.fillStyle = state.lanternLit ? PALETTE.windowWarm : '#3a3048';
  ellipse(ctx, x, y + 26, 14, 18);
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();
}

function drawBramble(ctx, state, now) {
  // Bramble the mouse postman: grey-brown, big ears, red scarf, satchel.
  const x = 420, y = 505;
  const sway = Math.sin(now / 500) * 2;
  // Tail.
  ctx.strokeStyle = '#c9a98a';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 6);
  ctx.quadraticCurveTo(x - 70, y + 6, x - 58, y + 22);
  ctx.stroke();
  // Body.
  ctx.fillStyle = '#8a6a52';
  ellipse(ctx, x, y - 34, 34, 42);
  ctx.fillStyle = '#d8c0a8';
  ellipse(ctx, x + 4, y - 22, 20, 26);
  // Ears.
  ctx.fillStyle = '#8a6a52';
  ellipse(ctx, x - 22, y - 78, 15, 20);
  ellipse(ctx, x + 22, y - 78, 15, 20);
  ctx.fillStyle = '#e8a0a0';
  ellipse(ctx, x - 22, y - 76, 8, 11);
  ellipse(ctx, x + 22, y - 76, 8, 11);
  // Head.
  ctx.fillStyle = '#8a6a52';
  ellipse(ctx, x, y - 62, 26, 24);
  ctx.fillStyle = '#241a2e';
  ellipse(ctx, x - 9, y - 66, 3.5, 4.5);
  ellipse(ctx, x + 11, y - 66, 3.5, 4.5);
  ctx.fillStyle = '#e87a7a';
  ellipse(ctx, x + 2, y - 54, 4, 3);
  // Red scarf, fluttering.
  ctx.fillStyle = '#c94f3d';
  ctx.fillRect(x - 24, y - 48, 48, 10);
  ctx.beginPath();
  ctx.moveTo(x + 20, y - 46);
  ctx.lineTo(x + 48 + sway, y - 38);
  ctx.lineTo(x + 44 + sway, y - 28);
  ctx.lineTo(x + 18, y - 38);
  ctx.closePath();
  ctx.fill();
  // Satchel with the moon letter peeking out.
  ctx.fillStyle = '#5a3a22';
  ctx.beginPath();
  ctx.roundRect(x - 52, y - 30, 30, 36, 6);
  ctx.fill();
  ctx.fillStyle = '#f6ead0';
  ctx.beginPath();
  ctx.roundRect(x - 48, y - 40, 22, 16, 3);
  ctx.fill();
  ctx.strokeStyle = '#e8c37a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x - 48, y - 32); ctx.lineTo(x - 37, y - 26); ctx.lineTo(x - 26, y - 32);
  ctx.stroke();
  // Feet.
  ctx.fillStyle = '#5a3a22';
  ellipse(ctx, x - 12, y + 6, 12, 5);
  ellipse(ctx, x + 14, y + 6, 12, 5);
  // Name tag.
  ctx.fillStyle = 'rgba(24, 16, 36, 0.75)';
  ctx.beginPath();
  ctx.roundRect(x - 52, y + 16, 104, 22, 8);
  ctx.fill();
  ctx.fillStyle = PALETTE.cream;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BRAMBLE · POSTMAN', x, y + 31);
}

function drawOwl(ctx, state, now) {
  // Hoot the owl postmaster on his branch, amber eyes, sleepy until tea.
  const x = 1062, y = 268;
  ctx.strokeStyle = '#3a2a1a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x - 90, y + 66);
  ctx.quadraticCurveTo(x, y + 44, x + 90, y + 62);
  ctx.stroke();
  ctx.fillStyle = '#2c4a44';
  ellipse(ctx, x - 78, y + 46, 16, 8);
  ellipse(ctx, x + 70, y + 40, 14, 7);
  const blink = Math.floor(now / 2600) % 5 === 0;
  ctx.fillStyle = '#7a5a3b';
  ellipse(ctx, x, y, 52, 62);
  ctx.fillStyle = '#a8763e';
  ellipse(ctx, x, y + 14, 40, 44);
  // Wings.
  ctx.fillStyle = '#5a3a22';
  ellipse(ctx, x - 46, y + 6, 14, 30);
  ellipse(ctx, x + 46, y + 6, 14, 30);
  // Ear tufts.
  ctx.beginPath();
  ctx.moveTo(x - 34, y - 52); ctx.lineTo(x - 44, y - 78); ctx.lineTo(x - 18, y - 58);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 34, y - 52); ctx.lineTo(x + 44, y - 78); ctx.lineTo(x + 18, y - 58);
  ctx.closePath(); ctx.fill();
  // Eyes: closed curves asleep, wide amber awake.
  if (state.delivered || state.teaBrewed) {
    ctx.fillStyle = '#ffd97a';
    ellipse(ctx, x - 20, y - 22, 13, 15);
    ellipse(ctx, x + 20, y - 22, 13, 15);
    ctx.fillStyle = '#241a2e';
    ellipse(ctx, x - 20, y - 22, 6, 8);
    ellipse(ctx, x + 20, y - 22, 6, 8);
  } else if (blink) {
    ctx.strokeStyle = '#241a2e';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 32, y - 22); ctx.lineTo(x - 8, y - 22); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, y - 22); ctx.lineTo(x + 32, y - 22); ctx.stroke();
  } else {
    ctx.fillStyle = '#ffd97a';
    ellipse(ctx, x - 20, y - 22, 11, 4);
    ellipse(ctx, x + 20, y - 22, 11, 4);
  }
  // Beak + tiny post cap.
  ctx.fillStyle = '#e8a06a';
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + 8, y - 8); ctx.lineTo(x, y + 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#1b2f55';
  ctx.beginPath();
  ctx.roundRect(x - 26, y - 66, 52, 14, 6);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 10px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('POST', x, y - 56);
  if (!state.delivered && !state.teaBrewed) {
    ctx.fillStyle = 'rgba(246, 234, 208, 0.9)';
    ctx.font = 'bold 20px Georgia, serif';
    ctx.fillText('Z z z', x + 66, y - 44);
  }
  // No name tag here: the hotspot chip below already names Hoot.
}

function drawHotspots(ctx, state, now, hoverId) {
  for (const h of HOTSPOTS) {
    const hovered = hoverId === h.id;
    const pulse = 1 + 0.12 * Math.sin(now / 350 + h.x);
    ctx.save();
    ctx.strokeStyle = hovered ? '#ffffff' : 'rgba(255, 233, 176, 0.9)';
    ctx.lineWidth = hovered ? 3.5 : 2;
    ctx.beginPath();
    ctx.arc(h.x, h.y, h.r * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(255, 233, 176, 0.10)';
    ctx.fill();
    // Sparkle marker at the ring's top.
    ctx.fillStyle = PALETTE.gold;
    ctx.font = '18px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', h.x, h.y - h.r - 6);
    // Label chip, always visible so the scene reads as playable at a glance.
    const label = h.label.toUpperCase();
    ctx.font = 'bold 12px Georgia, serif';
    const w = ctx.measureText(label).width + 20;
    ctx.fillStyle = hovered ? 'rgba(232, 195, 122, 0.95)' : 'rgba(24, 16, 36, 0.78)';
    ctx.beginPath();
    ctx.roundRect(h.x - w / 2, h.y + h.r + 6, w, 22, 9);
    ctx.fill();
    ctx.fillStyle = hovered ? PALETTE.ink : PALETTE.cream;
    ctx.fillText(label, h.x, h.y + h.r + 21);
    ctx.restore();
  }
}

function drawTopBar(ctx, state) {
  ctx.fillStyle = 'rgba(24, 16, 36, 0.88)';
  ctx.fillRect(0, 0, VIEW.w, 64);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('BRAMBLE & THE BORROWED MOON', 36, 24);
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '16px Georgia, serif';
  ctx.fillText(objectiveLine(state), 36, 48);
  // Progress: four stars for the four beats.
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i < state.stepsDone ? PALETTE.gold : 'rgba(246, 234, 208, 0.25)';
    ctx.font = '22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('★', 1150 + i * 30, 32);
  }
  ctx.fillStyle = 'rgba(246, 234, 208, 0.7)';
  ctx.font = '12px Georgia, serif';
  ctx.fillText('a point-and-click tale', 1150, 52);
}

function drawGround(ctx, state, now) {
  // Stone path from Bramble to the cottage door.
  ctx.fillStyle = PALETTE.pathStone;
  const stones = [[430, 545], [500, 552], [575, 548], [640, 556], [700, 550]];
  for (const [x, y] of stones) ellipse(ctx, x, y, 34, 10);
  ctx.fillStyle = PALETTE.grass;
  ctx.fillRect(0, 540, VIEW.w, 24);
  // Grass tufts.
  ctx.strokeStyle = '#5a8a4a';
  ctx.lineWidth = 2;
  for (let x = 20; x < VIEW.w; x += 46) {
    ctx.beginPath();
    ctx.moveTo(x, 564); ctx.lineTo(x - 5, 548); ctx.moveTo(x + 8, 564); ctx.lineTo(x + 12, 550);
    ctx.stroke();
  }
  // Fireflies drift over the grass.
  for (const f of FIREFLIES) {
    const fx = f.x + Math.sin(now / 1400 * f.s + f.p) * 18;
    const fy = f.y + Math.cos(now / 1100 * f.s + f.p) * 10;
    ctx.globalAlpha = state.lanternLit ? 0.9 : 0.45;
    ctx.fillStyle = '#ffe98a';
    ellipse(ctx, fx, fy, f.r, f.r);
  }
  ctx.globalAlpha = 1;
  // Click sparkles.
  for (const s of state.sparkles) {
    const age = (now - s.born) / s.life;
    if (age < 0 || age > 1) continue;
    ctx.globalAlpha = 1 - age;
    ctx.fillStyle = '#ffe9b0';
    ellipse(ctx, s.x, s.y - age * 26, 3 + age * 5, 3 + age * 5);
  }
  ctx.globalAlpha = 1;
}

export function render(ctx, state, now, hoverId) {
  ctx.clearRect(0, 0, VIEW.w, VIEW.h);
  drawSky(ctx, state, now);
  drawHills(ctx);
  drawCottage(ctx, state, now);
  drawLantern(ctx, state, now);
  drawGround(ctx, state, now);
  drawBramble(ctx, state, now);
  drawOwl(ctx, state, now);
  drawHotspots(ctx, state, now, hoverId);
  drawInventory(ctx, state, now);
  drawDialogue(ctx, state.dialogue, now);
  drawTopBar(ctx, state);
  if (state.delivered) {
    ctx.fillStyle = 'rgba(255, 233, 176, 0.92)';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦ DELIVERED BEFORE DAWN ✦', VIEW.w / 2, 120);
  }
  // Footer hint.
  ctx.fillStyle = 'rgba(246, 234, 208, 0.6)';
  ctx.font = '13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Click a glowing ring to act · Click a satchel object, then click where it belongs · M mutes the music', VIEW.w / 2, 792);
}
