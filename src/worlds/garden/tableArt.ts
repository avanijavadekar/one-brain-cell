import type { CanvasTexture } from "three";
import { dab, makeRandom, newCanvas, pick, softBlob, toTexture } from "./painting";

// ---------- A shallow wicker basket heaped with strawberries ----------
export function makeStrawberryBasketTexture(): CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(163);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const reds = ["#e0526a", "#d8405a", "#ea6a7e", "#cf3a52"];

  // One strawberry: a mass of red strokes, a highlight, seeds and a leafy cap
  const berry = (x: number, y: number, s: number) => {
    for (let i = 0; i < 7; i++) {
      dab(
        ctx,
        x + (r() - 0.5) * 8 * s,
        y + (r() - 0.5) * 8 * s,
        16 * s,
        18 * s,
        (r() - 0.5) * 0.6,
        pick(r, reds),
        0.7
      );
    }
    dab(ctx, x - 5 * s, y - 6 * s, 5 * s, 4 * s, 0, "#ff9aa8", 0.7);
    for (let k = 0; k < 6; k++) {
      dab(ctx, x + (r() - 0.5) * 20 * s, y + (r() - 0.3) * 22 * s, 1.4, 2.2, 0, "#f6dd8a", 0.9);
    }
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * Math.PI * 2;
      dab(ctx, x + Math.cos(a) * 7 * s, y - 15 * s + Math.sin(a) * 3 * s, 8 * s, 3.5 * s, a, "#6f9a5a", 0.95);
    }
  };

  // The heap, painted from the back row to the front row
  const rows: [number, number[]][] = [
    [92, [96, 128, 160]],
    [110, [70, 102, 134, 166, 196]],
    [134, [62, 92, 122, 152, 182]],
  ];
  for (const [y, xs] of rows) {
    for (const x of xs) berry(x + (r() - 0.5) * 6, y + (r() - 0.5) * 6, 0.95 + r() * 0.15);
  }

  // The basket body, in front of the berries
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(42, 152);
    ctx.lineTo(214, 152);
    ctx.lineTo(196, 228);
    ctx.quadraticCurveTo(128, 242, 60, 228);
    ctx.closePath();
  };

  ctx.fillStyle = "#d9a966";
  body();
  ctx.fill();

  ctx.save();
  body();
  ctx.clip();
  // woven blocks
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 10; col++) {
      const x = col * 28 + (row % 2) * 14 - 14;
      ctx.fillStyle = (row + col) % 2 === 0 ? "#d9a966" : "#c4904f";
      ctx.fillRect(x + 1, 152 + row * 16 + 1, 26, 14);
    }
  }
  // dark grooves between the strands
  ctx.fillStyle = "rgba(138,90,48,0.55)";
  for (let row = 0; row <= 6; row++) ctx.fillRect(0, 152 + row * 16, S, 2);
  // painterly speckle, plus shade on the lower right
  for (let i = 0; i < 120; i++) {
    dab(ctx, 40 + r() * 180, 150 + r() * 90, 4 + r() * 8, 2 + r() * 3, r() * 3, pick(r, ["#e8c07f", "#a8703a"]), 0.22);
  }
  softBlob(ctx, 190, 220, 70, [90, 55, 30], 0.28);
  ctx.restore();

  ctx.strokeStyle = "#8a5a30";
  ctx.lineWidth = 4;
  body();
  ctx.stroke();

  // the rim: dark line first, lighter line on top
  ctx.strokeStyle = "#8a5a30";
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(40, 152);
  ctx.quadraticCurveTo(128, 170, 216, 152);
  ctx.stroke();
  ctx.strokeStyle = "#c98a4b";
  ctx.lineWidth = 9;
  ctx.stroke();

  return toTexture(canvas);
}

// ---------- A pink porcelain cup of tea on a saucer ----------
export function makeTeacupTexture(): CanvasTexture {
  const W = 256;
  const H = 192;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(167);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const oval = (x: number, y: number, rx: number, ry: number) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  };

  // saucer
  ctx.fillStyle = "#f7b8c8";
  ctx.strokeStyle = "#c97c94";
  ctx.lineWidth = 3.5;
  oval(128, 160, 104, 24);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#fbd0dc";
  oval(128, 156, 66, 13);
  ctx.fill();

  // handle (dark line first, lighter line on top)
  ctx.strokeStyle = "#c97c94";
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(188, 98);
  ctx.quadraticCurveTo(234, 92, 228, 124);
  ctx.quadraticCurveTo(222, 150, 178, 140);
  ctx.stroke();
  ctx.strokeStyle = "#f8c6d4";
  ctx.lineWidth = 7;
  ctx.stroke();

  // cup body
  const body = () => {
    ctx.beginPath();
    ctx.moveTo(64, 86);
    ctx.quadraticCurveTo(66, 152, 128, 154);
    ctx.quadraticCurveTo(190, 152, 192, 86);
    ctx.closePath();
  };
  ctx.fillStyle = "#f8c6d4";
  body();
  ctx.fill();

  ctx.save();
  body();
  ctx.clip();
  for (let i = 0; i < 130; i++) {
    dab(
      ctx,
      60 + r() * 140,
      84 + r() * 72,
      6 + r() * 10,
      3 + r() * 5,
      r() * Math.PI,
      pick(r, ["#fbd9e3", "#f3b0c2", "#ffffff"]),
      0.18
    );
  }
  // a honey band and three little dots
  ctx.fillStyle = "rgba(232,184,109,0.95)";
  ctx.fillRect(60, 108, 140, 5);
  const dots: [number, number][] = [[100, 130], [128, 137], [156, 130]];
  for (const [x, y] of dots) dab(ctx, x, y, 4, 4, 0, "#e8b86d", 0.95);
  softBlob(ctx, 90, 104, 34, [255, 255, 255], 0.35); // light on the left
  softBlob(ctx, 176, 138, 40, [150, 70, 100], 0.22); // shade on the right
  ctx.restore();

  ctx.strokeStyle = "#c97c94";
  ctx.lineWidth = 3.5;
  body();
  ctx.stroke();

  // the top rim and the tea
  ctx.fillStyle = "#fbd9e3";
  oval(128, 86, 64, 15);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#d9953f";
  oval(128, 88, 54, 10);
  ctx.fill();
  softBlob(ctx, 112, 86, 22, [255, 222, 150], 0.5);

  return toTexture(canvas);
}