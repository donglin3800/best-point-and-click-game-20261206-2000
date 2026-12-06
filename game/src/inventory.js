// Bramble & the Borrowed Moon — the inventory strip.
// One job only: where the satchel slots sit, what they hold, and how they look.

import { PALETTE, VIEW } from './config.js';
import { inventoryItems } from './state.js';

export const STRIP = { x: 36, y: 564, w: VIEW.w - 72, h: 58 };

export function slotRects(state) {
  const items = inventoryItems(state);
  return items.map((item, i) => ({
    item,
    x: STRIP.x + 150 + i * 118,
    y: STRIP.y + 6,
    w: 106,
    h: 46,
  }));
}

export function hitSlot(state, px, py) {
  const hit = slotRects(state).find((s) => px >= s.x && px <= s.x + s.w && py >= s.y && py <= s.y + s.h);
  return hit ? hit.item.id : null;
}

export function drawInventory(ctx, state, now) {
  ctx.save();
  ctx.fillStyle = PALETTE.inventoryBg;
  ctx.strokeStyle = 'rgba(232, 195, 122, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('SATCHEL', STRIP.x + 18, STRIP.y + STRIP.h / 2);
  ctx.fillStyle = 'rgba(246, 234, 208, 0.75)';
  ctx.font = '13px Georgia, serif';
  ctx.fillText('click an object, then click where it belongs', STRIP.x + 640, STRIP.y + STRIP.h / 2);

  for (const slot of slotRects(state)) {
    const selected = state.selected === slot.item.id;
    ctx.fillStyle = selected ? 'rgba(232, 195, 122, 0.35)' : 'rgba(246, 234, 208, 0.10)';
    ctx.strokeStyle = selected ? PALETTE.gold : 'rgba(246, 234, 208, 0.35)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.beginPath();
    ctx.roundRect(slot.x, slot.y, slot.w, slot.h, 10);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = slot.item.color;
    ctx.font = '22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(slot.item.glyph, slot.x + 22, slot.y + slot.h / 2 + 1);
    ctx.fillStyle = PALETTE.cream;
    ctx.font = 'bold 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(slot.item.short, slot.x + 42, slot.y + slot.h / 2 + 1);
    if (selected) {
      const bob = Math.sin(now / 240) * 2;
      ctx.fillStyle = PALETTE.gold;
      ctx.font = 'bold 11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('IN PAW ▲', slot.x + slot.w / 2, slot.y - 8 + bob);
    }
  }
  ctx.restore();
}
