// Bramble & the Borrowed Moon — dialogue box drawing.
// One job only: the bottom dialogue panel, speaker name and wrapped text.

import { PALETTE, VIEW } from './config.js';

export function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function drawDialogue(ctx, dialogue, now) {
  const x = 36;
  const y = VIEW.h - 168;
  const w = VIEW.w - 72;
  const h = 96;
  ctx.save();
  ctx.fillStyle = 'rgba(24, 16, 36, 0.92)';
  ctx.strokeStyle = PALETTE.dialogueEdge;
  ctx.lineWidth = 2;
  roundRect(ctx, x, y, w, h, 16);
  ctx.fill();
  ctx.stroke();
  // Speaker tab
  ctx.fillStyle = PALETTE.gold;
  roundRect(ctx, x + 18, y - 14, 150, 28, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(dialogue.who.toUpperCase(), x + 93, y + 1);
  // Text
  ctx.fillStyle = PALETTE.cream;
  ctx.font = '21px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  const lines = wrapText(ctx, dialogue.text, w - 56);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, x + 28, y + 26 + i * 28);
  });
  // Blinking continue dot
  if (Math.floor(now / 500) % 2 === 0) {
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(x + w - 28, y + h - 20, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
