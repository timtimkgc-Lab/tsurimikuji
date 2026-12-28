import { OmikujiResult } from '../types/omikuji';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapJapaneseText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const lines: string[] = [];
  let current = '';
  for (const char of text) {
    const test = current + char;
    if (ctx.measureText(test).width > maxWidth && current.length > 0) {
      lines.push(current);
      current = char;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function loadSameOriginImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawFallbackSticker(
  ctx: CanvasRenderingContext2D,
  result: OmikujiResult,
  x: number,
  y: number,
  size: number
) {
  const { lure } = result;
  ctx.save();
  roundRectPath(ctx, x, y, size, size, 28);
  ctx.clip();

  // Metallic gold frame background
  const goldGrad = ctx.createLinearGradient(x, y, x + size, y + size);
  goldGrad.addColorStop(0, '#f3d26b');
  goldGrad.addColorStop(0.4, '#c89128');
  goldGrad.addColorStop(0.68, '#fae397');
  goldGrad.addColorStop(1, '#a8721b');
  ctx.fillStyle = goldGrad;
  ctx.fillRect(x, y, size, size);

  // Inner sticker artwork area
  const pad = 18;
  const innerX = x + pad;
  const innerY = y + pad;
  const innerSize = size - pad * 2;
  roundRectPath(ctx, innerX, innerY, innerSize, innerSize, 18);
  ctx.save();
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(innerX, innerY, innerX + innerSize, innerY + innerSize);
  bgGrad.addColorStop(0, lure.bgGradient[0]);
  bgGrad.addColorStop(1, lure.bgGradient[1]);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(innerX, innerY, innerSize, innerSize);

  // Sunburst rays
  const cx = innerX + innerSize / 2;
  const cy = innerY + innerSize * 0.44;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = 'rgba(255, 244, 196, 0.18)';
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-22, -innerSize);
    ctx.lineTo(22, -innerSize);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Stylized lure emblem in center
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = '#f5d469';
  ctx.strokeStyle = '#5c2312';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(0, 0, 108, 42, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#c8372d';
  ctx.beginPath();
  ctx.arc(-62, -6, 10, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(-65, -8, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 248, 224, 0.72)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-110, 62);
  ctx.quadraticCurveTo(-55, 48, 0, 62);
  ctx.quadraticCurveTo(55, 76, 110, 62);
  ctx.stroke();
  ctx.restore();

  // Top quiet sticker label
  ctx.fillStyle = 'rgba(255, 246, 214, 0.85)';
  ctx.font = '600 20px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('釣運シール', innerX + 20, innerY + 38);

  // Bottom red ribbon with katakana lure name
  const ribbonH = 74;
  const ribbonX = innerX + 18;
  const ribbonY = innerY + innerSize - ribbonH - 20;
  const ribbonW = innerSize - 36;
  ctx.fillStyle = '#c82d26';
  ctx.strokeStyle = '#f4cf63';
  ctx.lineWidth = 4;
  roundRectPath(ctx, ribbonX, ribbonY, ribbonW, ribbonH, 8);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#fffdf5';
  ctx.font = '800 32px "Shippori Mincho", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(lure.name, ribbonX + ribbonW / 2, ribbonY + ribbonH / 2 + 2);

  ctx.restore();

  // Inner gold hairline border
  ctx.strokeStyle = '#7b4f12';
  ctx.lineWidth = 4;
  roundRectPath(ctx, innerX, innerY, innerSize, innerSize, 18);
  ctx.stroke();

  ctx.restore();
}

function drawHoloSheen(
  ctx: CanvasRenderingContext2D,
  holoStyle: OmikujiResult['rank']['holoStyle'],
  x: number,
  y: number,
  size: number
) {
  ctx.save();
  roundRectPath(ctx, x, y, size, size, 28);
  ctx.clip();

  const sheen = ctx.createLinearGradient(x, y, x + size, y + size);
  if (holoStyle === 'rainbow') {
    sheen.addColorStop(0, 'rgba(255, 90, 120, 0.16)');
    sheen.addColorStop(0.25, 'rgba(255, 220, 90, 0.22)');
    sheen.addColorStop(0.5, 'rgba(110, 240, 200, 0.20)');
    sheen.addColorStop(0.75, 'rgba(120, 180, 255, 0.20)');
    sheen.addColorStop(1, 'rgba(255, 210, 110, 0.18)');
  } else if (holoStyle === 'gold') {
    sheen.addColorStop(0.15, 'rgba(255, 238, 170, 0)');
    sheen.addColorStop(0.45, 'rgba(255, 232, 130, 0.25)');
    sheen.addColorStop(0.52, 'rgba(255, 255, 240, 0.34)');
    sheen.addColorStop(0.62, 'rgba(225, 170, 48, 0.16)');
    sheen.addColorStop(0.85, 'rgba(255, 238, 170, 0)');
  } else if (holoStyle === 'warm') {
    sheen.addColorStop(0.2, 'rgba(255, 224, 150, 0)');
    sheen.addColorStop(0.5, 'rgba(255, 214, 138, 0.24)');
    sheen.addColorStop(0.8, 'rgba(255, 224, 150, 0)');
  } else {
    sheen.addColorStop(0.25, 'rgba(255, 255, 255, 0)');
    sheen.addColorStop(0.5, 'rgba(235, 246, 255, 0.22)');
    sheen.addColorStop(0.75, 'rgba(255, 255, 255, 0)');
  }

  ctx.fillStyle = sheen;
  ctx.fillRect(x, y, size, size);

  // Subtle gold outer rim on sticker
  ctx.strokeStyle = '#d9aa3c';
  ctx.lineWidth = 6;
  roundRectPath(ctx, x + 3, y + 3, size - 6, size - 6, 26);
  ctx.stroke();

  ctx.restore();
}

export async function renderResultCardToPng(result: OmikujiResult): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system Japanese fonts
    }
  }

  const width = 1080;
  const height = 1800;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable');
  }

  // 1. Deep indigo-teal outer canvas backdrop
  const bgGrad = ctx.createLinearGradient(0, 0, 0, height);
  bgGrad.addColorStop(0, '#0d202c');
  bgGrad.addColorStop(0.5, '#122b3a');
  bgGrad.addColorStop(1, '#0b1b25');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle confetti flecks in outer margin based on rank
  const flecks = Math.min(28, result.rank.confettiCount);
  for (let i = 0; i < flecks; i++) {
    const px = ((i * 197 + 43) % (width - 80)) + 40;
    const py = ((i * 313 + 71) % (height - 80)) + 40;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate((i * 42 * Math.PI) / 180);
    ctx.fillStyle = result.rank.confettiPalette[i % result.rank.confettiPalette.length];
    ctx.globalAlpha = 0.45;
    ctx.fillRect(-7, -4, 14, 8);
    ctx.restore();
  }

  // 2. Main warm washi omikuji paper slip
  const marginX = 52;
  const marginY = 48;
  const cardW = width - marginX * 2;
  const cardH = height - marginY * 2;

  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.42)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 14;
  roundRectPath(ctx, marginX, marginY, cardW, cardH, 28);
  ctx.fillStyle = '#faf4e6';
  ctx.fill();
  ctx.restore();

  // Double gold hairline omikuji frame
  ctx.strokeStyle = '#c89b3c';
  ctx.lineWidth = 4;
  roundRectPath(ctx, marginX + 18, marginY + 18, cardW - 36, cardH - 36, 20);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(200, 155, 60, 0.45)';
  ctx.lineWidth = 2;
  roundRectPath(ctx, marginX + 28, marginY + 28, cardW - 56, cardH - 56, 14);
  ctx.stroke();

  // 3. Top header label
  ctx.fillStyle = '#7c5d2a';
  ctx.font = '600 24px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('二〇二七年 釣運おみくじ', width / 2, marginY + 86);

  // 4. Fortune Rank Badge ABOVE sticker
  const badgeCenterY = marginY + 168;
  const { rank } = result;
  if (rank.badgeStyle === 'stamp-warm') {
    ctx.save();
    ctx.translate(width / 2, badgeCenterY);
    ctx.rotate(-0.025);
    const bw = 420;
    const bh = 112;
    roundRectPath(ctx, -bw / 2, -bh / 2, bw, bh, 18);
    ctx.fillStyle = '#f9ebd6';
    ctx.fill();
    ctx.strokeStyle = '#b84a27';
    ctx.lineWidth = 6;
    ctx.stroke();
    roundRectPath(ctx, -bw / 2 + 8, -bh / 2 + 8, bw - 16, bh - 16, 12);
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#b84a27';
    ctx.font = '700 20px "Zen Kaku Gothic New", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('大逆転祈願印', 0, -28);

    ctx.font = '800 54px "Shippori Mincho", serif';
    ctx.fillText(rank.label, 0, 18);
    ctx.restore();
  } else {
    const bw = rank.id === 'chodaikichi' ? 410 : 340;
    const bh = 104;
    const bx = width / 2 - bw / 2;
    const by = badgeCenterY - bh / 2;

    if (rank.badgeStyle === 'ribbon-rainbow') {
      // Ribbon notches
      ctx.fillStyle = '#8f1b15';
      ctx.fillRect(bx - 20, by + 16, 22, bh - 32);
      ctx.fillRect(bx + bw - 2, by + 16, 22, bh - 32);
      const rGrad = ctx.createLinearGradient(bx, by, bx + bw, by);
      rGrad.addColorStop(0, '#b4231c');
      rGrad.addColorStop(0.5, '#d63b2f');
      rGrad.addColorStop(1, '#b4231c');
      ctx.fillStyle = rGrad;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = '#e9c45a';
      ctx.lineWidth = 5;
      ctx.strokeRect(bx, by, bw, bh);
    } else {
      ctx.fillStyle =
        rank.badgeStyle === 'fuda-vermilion'
          ? '#c8372d'
          : rank.badgeStyle === 'fuda-teal'
            ? '#1d5b5a'
            : '#1b435d';
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = rank.badgeStyle === 'fuda-vermilion' ? '#e5b84b' : '#b8c8d1';
      ctx.lineWidth = 4;
      ctx.strokeRect(bx, by, bw, bh);
    }

    ctx.fillStyle = '#fff9eb';
    ctx.font = '800 62px "Shippori Mincho", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(rank.label, width / 2, badgeCenterY + 4);
  }

  // Sub-label under rank
  ctx.fillStyle = '#6c5331';
  ctx.font = '500 22px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(rank.subLabel, width / 2, marginY + 260);

  // 5. 2027 Catch Title
  ctx.fillStyle = '#1b1a18';
  ctx.font = '700 36px "Shippori Mincho", serif';
  const titleLines = wrapJapaneseText(ctx, `「${result.catchTitle}」`, cardW - 140);
  let cursorY = marginY + 322;
  for (const line of titleLines.slice(0, 2)) {
    ctx.fillText(line, width / 2, cursorY);
    cursorY += 46;
  }

  // 6. Square 1:1 Lure Sticker
  const stickerSize = 420;
  const stickerX = Math.round((width - stickerSize) / 2);
  const stickerY = cursorY + 12;

  const stickerImg = await loadSameOriginImage(`/images/lures/${result.lure.file}`);
  if (stickerImg) {
    ctx.save();
    roundRectPath(ctx, stickerX, stickerY, stickerSize, stickerSize, 28);
    ctx.clip();
    // Cover-fit 1:1 square
    const imgRatio = stickerImg.width / stickerImg.height;
    let drawW = stickerSize;
    let drawH = stickerSize;
    let offsetX = 0;
    let offsetY = 0;
    if (imgRatio > 1) {
      drawW = stickerSize * imgRatio;
      offsetX = -(drawW - stickerSize) / 2;
    } else if (imgRatio < 1) {
      drawH = stickerSize / imgRatio;
      offsetY = -(drawH - stickerSize) / 2;
    }
    ctx.drawImage(stickerImg, stickerX + offsetX, stickerY + offsetY, drawW, drawH);
    ctx.restore();
  } else {
    drawFallbackSticker(ctx, result, stickerX, stickerY, stickerSize);
  }
  drawHoloSheen(ctx, rank.holoStyle, stickerX, stickerY, stickerSize);

  // Concise lure blessing note below sticker (no redundant huge duplicate lure title)
  let infoY = stickerY + stickerSize + 44;
  ctx.fillStyle = '#9a3026';
  ctx.font = '700 24px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`運気アップルアー：${result.lure.luckTrait}`, width / 2, infoY);

  infoY += 36;
  ctx.fillStyle = '#3b352c';
  ctx.font = '400 22px "Zen Kaku Gothic New", sans-serif';
  const blessingLines = wrapJapaneseText(ctx, result.lure.blessing, cardW - 144);
  for (const line of blessingLines.slice(0, 2)) {
    ctx.fillText(line, width / 2, infoY);
    infoY += 32;
  }

  // Hairline divider
  const divY = infoY + 14;
  ctx.strokeStyle = 'rgba(182, 146, 80, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(marginX + 64, divY);
  ctx.lineTo(width - marginX - 64, divY);
  ctx.stroke();

  // 7. Five Category Ratings & Comments
  let rowY = divY + 46;
  const leftColX = marginX + 68;
  const starColX = marginX + 270;
  const commentColX = marginX + 445;
  const commentMaxW = width - marginX - 68 - commentColX;

  for (const cat of result.categories) {
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    // Category label
    ctx.fillStyle = '#1f1d1a';
    ctx.font = '700 24px "Shippori Mincho", serif';
    ctx.fillText(cat.label, leftColX, rowY);

    // Stars
    const filled = '★'.repeat(cat.stars);
    const empty = '☆'.repeat(5 - cat.stars);
    ctx.font = '700 24px "Zen Kaku Gothic New", sans-serif';
    ctx.fillStyle = '#c88b1e';
    ctx.fillText(filled, starColX, rowY);
    const filledW = ctx.measureText(filled).width;
    ctx.fillStyle = '#cfc3aa';
    ctx.fillText(empty, starColX + filledW, rowY);

    // Comment (up to 2 compact lines)
    ctx.fillStyle = '#474036';
    ctx.font = '400 20px "Zen Kaku Gothic New", sans-serif';
    const cLines = wrapJapaneseText(ctx, cat.comment, commentMaxW);
    ctx.fillText(cLines[0] ?? '', commentColX, rowY - 2);
    if (cLines[1]) {
      ctx.fillText(cLines[1], commentColX, rowY + 25);
    }

    rowY += cLines[1] ? 78 : 62;
  }

  // 8. Lucky Color & Lucky Action Footer Panel
  const boxY = Math.max(rowY + 12, marginY + cardH - 255);
  const boxX = marginX + 64;
  const boxW = cardW - 128;
  const boxH = 172;

  roundRectPath(ctx, boxX, boxY, boxW, boxH, 16);
  ctx.fillStyle = '#f1e7d2';
  ctx.fill();
  ctx.strokeStyle = 'rgba(182, 146, 80, 0.55)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Lucky color row
  ctx.fillStyle = '#8b2e24';
  ctx.font = '700 20px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('ラッキーカラー', boxX + 28, boxY + 42);

  // Color swatch dot
  ctx.beginPath();
  ctx.arc(boxX + 194, boxY + 35, 12, 0, Math.PI * 2);
  ctx.fillStyle = result.luckyColor.hex;
  ctx.fill();
  ctx.strokeStyle = '#574a37';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#1f1c18';
  ctx.font = '700 22px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText(`${result.luckyColor.name}`, boxX + 216, boxY + 43);

  // Lucky action row
  ctx.fillStyle = '#8b2e24';
  ctx.font = '700 20px "Zen Kaku Gothic New", sans-serif';
  ctx.fillText('開運アクション', boxX + 28, boxY + 94);

  ctx.fillStyle = '#29241e';
  ctx.font = '500 22px "Zen Kaku Gothic New", sans-serif';
  const actionLines = wrapJapaneseText(ctx, result.luckyAction, boxW - 56);
  ctx.fillText(actionLines[0] ?? '', boxX + 28, boxY + 128);
  if (actionLines[1]) {
    ctx.fillText(actionLines[1], boxX + 28, boxY + 156);
  }

  // Bottom attribution line inside card
  ctx.fillStyle = '#8b7b5f';
  ctx.font = '500 19px "Zen Kaku Gothic New", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('2027年 釣運おみくじ  ·  新年の水辺に良いご縁を', width / 2, marginY + cardH - 42);

  return canvas.toDataURL('image/png');
}
