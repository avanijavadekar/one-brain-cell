import type { CanvasTexture } from "three";
import { dab, makeRandom, newCanvas, pick, softBlob, toTexture } from "./painting";

// ---------- A wide watercolour sky with soft clouds ----------
export function makeSkyTexture2(): CanvasTexture {
  const W = 1024;
  const H = 512;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(3);

  // blue at the top, warm cream near the horizon
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#8fc0de");
  g.addColorStop(0.2, "#a9cde4");
  g.addColorStop(0.34, "#d3e6ea");
  g.addColorStop(0.42, "#f6ead2");
  g.addColorStop(0.55, "#f8dcc4");
  g.addColorStop(1, "#f5d6bd");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // wide, faint brush washes so it doesn't look like a flat gradient
  for (let i = 0; i < 420; i++) {
    dab(
      ctx,
      r() * W,
      r() * H * 0.7,
      50 + r() * 110,
      5 + r() * 11,
      (r() - 0.5) * 0.12,
      pick(r, ["#ffffff", "#bcd9ea", "#e9f1ee", "#f7e3d0"]),
      0.06 + r() * 0.1
    );
  }

  // a warm pink glow near the horizon
  for (let i = 0; i < 8; i++) {
    softBlob(ctx, r() * W, H * (0.38 + r() * 0.12), 120 + r() * 120, [247, 184, 200], 0.12);
  }

  // clouds: a few overlapping soft puffs, with a blue-grey underside
  for (let c = 0; c < 10; c++) {
    const cx = W * (0.08 + r() * 0.84);
    const cy = 50 + r() * 140;
    const puffs = 6 + Math.floor(r() * 4);
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1.7, 1); // squash wide, like a cloud
    softBlob(ctx, 0, 16, 46, [150, 175, 205], 0.16);
    for (let p = 0; p < puffs; p++) {
      softBlob(ctx, (r() - 0.5) * 90, (r() - 0.5) * 26, 26 + r() * 26, [255, 255, 255], 0.5);
    }
    ctx.restore();
  }

  return toTexture(canvas);
}

// ---------- Tree canopies: leafy, blossom or apple ----------
export type CanopyKind = "leaf" | "blossom" | "apple";

export function makeCanopyTexture2(seed: number, kind: CanopyKind): CanvasTexture {
  const S = 1024;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(seed);

  const cx = S / 2;
  const cy = S * 0.55;
  const rx = S * 0.45;
  const ry = S * 0.37;

  const dark = ["#5f8a55", "#6f9a5a", "#557f58"];
  const mid = ["#7fa86a", "#8fb26e", "#98bd78"];
  const light = ["#b4d08c", "#cfe0a0", "#e3ebb4"];

  // the base mass of leaves: darker at the bottom, lighter at the top
  const leafCount = kind === "blossom" ? 3600 : 4600;
  for (let i = 0; i < leafCount; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const t = (y - (cy - ry)) / (ry * 2); // 0 at the top, 1 at the bottom
    let pool = t > 0.62 ? dark : t > 0.3 ? mid : light;
    if (r() < 0.3) pool = mid;
    dab(ctx, x, y, 16 + r() * 26, 9 + r() * 14, r() * Math.PI, pick(r, pool), 0.45 + r() * 0.4);
  }

  // sun-struck leaves
  for (let i = 0; i < 160; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.9;
    dab(
      ctx,
      cx + Math.cos(a) * rx * d,
      cy - ry * 0.2 + Math.sin(a) * ry * d * 0.7,
      10 + r() * 14,
      6 + r() * 8,
      r() * Math.PI,
      pick(r, ["#f1f0b8", "#e3ebb4"]),
      0.45 + r() * 0.3
    );
  }

  if (kind === "blossom") {
    // lots of pink blossom
    for (let i = 0; i < 700; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 0.95;
      dab(
        ctx,
        cx + Math.cos(a) * rx * d,
        cy - ry * 0.1 + Math.sin(a) * ry * d * 0.85,
        9 + r() * 14,
        6 + r() * 9,
        r() * Math.PI,
        pick(r, ["#f29bb3", "#f7b8c8", "#fbd5de", "#fde9ee"]),
        0.55 + r() * 0.35
      );
    }
  }

  if (kind === "apple") {
    // little red apples with a highlight
    for (let i = 0; i < 75; i++) {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * 0.85;
      const x = cx + Math.cos(a) * rx * d;
      const y = cy + Math.sin(a) * ry * d;
      dab(ctx, x, y, 12, 12, 0, pick(r, ["#d9503e", "#e0643f", "#e8764a"]), 0.95);
      dab(ctx, x - 4, y - 5, 4, 3, 0, "#f6c7a0", 0.8);
    }
  }

  return toTexture(canvas);
}

// ---------- One butterfly wing (the right one; the left is its mirror) ----------
// The inner edge is on the left, where the wing meets the body.
export function makeWingTexture(base: string, accent: string): CanvasTexture {
  const S = 128;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(base.length * 97 + accent.length);

  const upper = () => {
    ctx.beginPath();
    ctx.ellipse(68, 48, 56, 34, -0.35, 0, Math.PI * 2);
  };
  const lower = () => {
    ctx.beginPath();
    ctx.ellipse(52, 92, 36, 26, 0.3, 0, Math.PI * 2);
  };

  // base colour of both lobes
  ctx.fillStyle = base;
  upper();
  ctx.fill();
  lower();
  ctx.fill();

  // paint strokes and spots, only where the wing already is
  ctx.globalCompositeOperation = "source-atop";
  for (let i = 0; i < 70; i++) {
    dab(ctx, r() * S, r() * S, 8 + r() * 10, 4 + r() * 5, r() * Math.PI, pick(r, ["#ffffff", base, accent]), 0.25);
  }
  const spots: [number, number][] = [[100, 36], [86, 56], [64, 100], [50, 80]];
  for (const [x, y] of spots) dab(ctx, x, y, 7, 6, 0, accent, 0.9);
  ctx.globalCompositeOperation = "source-over";

  // dark outline, like pen on watercolour
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#5b3a4a";
  upper();
  ctx.stroke();
  lower();
  ctx.stroke();
  ctx.globalAlpha = 1;

  return toTexture(canvas);
}