import type { CanvasTexture } from "three";
import { dab, makeRandom, newCanvas, pick, softBlob, toTexture } from "./painting";

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// Pink gingham: see-through bands crossing each other
function gingham(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  cell: number,
  alpha: number
) {
  ctx.fillStyle = `rgba(238,140,168,${alpha})`;
  for (let gy = y; gy < y + h; gy += cell * 2) ctx.fillRect(x, gy, w, cell);
  for (let gx = x; gx < x + w; gx += cell * 2) ctx.fillRect(gx, y, cell, h);
}

function star(ctx: CanvasRenderingContext2D, x: number, y: number, rad: number, fill: string) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 - Math.PI / 2;
    const rr = i % 2 === 0 ? rad : rad * 0.32;
    if (i === 0) ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    else ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
}

// Split text into lines that fit a given width
function wrapText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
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

// ---------- The golden halo around the basket ----------
export function makeGlowTexture(): CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  softBlob(ctx, 128, 128, 128, [255, 214, 120], 0.85);
  softBlob(ctx, 128, 128, 72, [255, 240, 190], 0.8);
  return toTexture(canvas);
}

// ---------- The folded napkin that floats out of the basket ----------
export function makeFoldedNapkinTexture(): CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(181);

  ctx.fillStyle = "#fbf0df";
  roundedRect(ctx, 22, 22, 212, 212, 26);
  ctx.fill();

  ctx.save();
  roundedRect(ctx, 22, 22, 212, 212, 26);
  ctx.clip();
  gingham(ctx, 22, 22, 212, 212, 26, 0.22);
  for (let i = 0; i < 90; i++) {
    dab(ctx, r() * S, r() * S, 6 + r() * 10, 3 + r() * 5, r() * Math.PI, pick(r, ["#fff7ea", "#f6c9d4", "#ffffff"]), 0.18);
  }
  // the folded-over half is a little darker
  ctx.fillStyle = "rgba(150,100,110,0.12)";
  ctx.beginPath();
  ctx.moveTo(234, 22);
  ctx.lineTo(234, 234);
  ctx.lineTo(22, 234);
  ctx.closePath();
  ctx.fill();
  // the crease, with a highlight beside it
  ctx.lineCap = "round";
  ctx.strokeStyle = "rgba(150,90,100,0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(234, 22);
  ctx.lineTo(22, 234);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.beginPath();
  ctx.moveTo(228, 16);
  ctx.lineTo(16, 228);
  ctx.stroke();
  softBlob(ctx, 80, 80, 90, [255, 244, 200], 0.3);
  ctx.restore();

  ctx.strokeStyle = "#c97c94";
  ctx.lineWidth = 5;
  ctx.lineJoin = "round";
  roundedRect(ctx, 22, 22, 212, 212, 26);
  ctx.stroke();

  return toTexture(canvas);
}

// ---------- The opened napkin with the question on it ----------
export async function makeNapkinTexture(question: string): Promise<CanvasTexture> {
  // Wait for the handwriting font before painting with it
  try {
    await document.fonts.load("700 60px Kalam");
  } catch {
    // if it fails we simply use a fallback handwriting font
  }

  const W = 1024;
  const H = 700;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(question.length * 13 + 5);

  ctx.fillStyle = "#fbf0df";
  roundedRect(ctx, 10, 10, W - 20, H - 20, 44);
  ctx.fill();

  ctx.save();
  roundedRect(ctx, 10, 10, W - 20, H - 20, 44);
  ctx.clip();

  // gingham border; the centre is calmer so the writing is easy to read
  gingham(ctx, 10, 10, W - 20, H - 20, 44, 0.2);
  ctx.fillStyle = "rgba(251,240,223,0.9)";
  roundedRect(ctx, 96, 96, W - 192, H - 192, 34);
  ctx.fill();

  for (let i = 0; i < 400; i++) {
    dab(ctx, r() * W, r() * H, 6 + r() * 14, 3 + r() * 6, r() * Math.PI, pick(r, ["#fff7ea", "#f6c9d4", "#ffffff"]), 0.12);
  }
  softBlob(ctx, 260, 200, 320, [255, 244, 200], 0.28);
  softBlob(ctx, 800, 560, 300, [150, 110, 130], 0.1);
  ctx.restore();

  ctx.strokeStyle = "#c97c94";
  ctx.lineWidth = 8;
  ctx.lineJoin = "round";
  roundedRect(ctx, 10, 10, W - 20, H - 20, 44);
  ctx.stroke();

  // two little honey stars
  star(ctx, 150, 150, 20, "#e8b86d");
  star(ctx, W - 150, H - 150, 20, "#e8b86d");

  // the question: start big, shrink until it fits
  let size = 80;
  let lines: string[] = [];
  while (size > 32) {
    ctx.font = `700 ${size}px Kalam, cursive`;
    lines = wrapText(ctx, question, 700);
    if (lines.length * size * 1.2 <= 400) break;
    size -= 4;
  }
  ctx.fillStyle = "#3a1f2b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lineHeight = size * 1.2;
  const startY = H / 2 - ((lines.length - 1) * lineHeight) / 2;
  lines.forEach((line, i) => ctx.fillText(line, W / 2, startY + i * lineHeight));

  return toTexture(canvas);
}

// ---------- The "tap me" tag that bobs above the basket ----------
export async function makeHintTexture(text: string): Promise<CanvasTexture> {
  try {
    await document.fonts.load("700 44px Kalam");
  } catch {
    // fallback font is fine
  }

  const W = 512;
  const H = 170;
  const { canvas, ctx } = newCanvas(W, H);
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#9b287b";
  ctx.lineWidth = 6;
  ctx.fillStyle = "#fbf0df";

  // the little pointer underneath (the card is drawn over its top edge)
  ctx.beginPath();
  ctx.moveTo(226, 100);
  ctx.lineTo(256, 152);
  ctx.lineTo(286, 100);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // the card
  roundedRect(ctx, 10, 10, 492, 100, 40);
  ctx.fill();
  ctx.stroke();

  let size = 52;
  ctx.font = `700 ${size}px Kalam, cursive`;
  while (ctx.measureText(text).width > 420 && size > 24) {
    size -= 2;
    ctx.font = `700 ${size}px Kalam, cursive`;
  }
  ctx.fillStyle = "#9b287b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, W / 2, 62);

  return toTexture(canvas);
}