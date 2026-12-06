import * as THREE from "three";

// ==========================================================
// THE PAINT BOX
// Draws painterly textures on hidden canvases using lots of
// overlapping brush dabs, then hands them to the 3D scene.
// ==========================================================

type Rand = () => number;

// A random number generator that gives the SAME numbers for the same seed,
// so the garden is painted the same way every time.
export function makeRandom(seed: number): Rand {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pick<T>(r: Rand, list: T[]): T {
  return list[Math.floor(r() * list.length)];
}

function newCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d")!;
  return { canvas, ctx };
}

function toTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

// One brush dab: a tilted oval of semi-transparent colour
function dab(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  rx: number,
  ry: number,
  angle: number,
  colour: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// A soft round wash of colour that fades to nothing at the edge
function softBlob(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rgb: [number, number, number],
  alpha: number
) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha})`);
  g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

// Paint each picture once and reuse it
const cache = new Map<string, THREE.CanvasTexture>();
export function cached(key: string, make: () => THREE.CanvasTexture): THREE.CanvasTexture {
  let texture = cache.get(key);
  if (!texture) {
    texture = make();
    cache.set(key, texture);
  }
  return texture;
}

// ---------- Sky: a soft watercolour wash with drifting clouds ----------
export function makeSkyTexture(): THREE.CanvasTexture {
  const W = 512;
  const H = 1024;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(3);

  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, "#bfdcec");
  g.addColorStop(0.45, "#dcebe8");
  g.addColorStop(0.75, "#f6ead4");
  g.addColorStop(1, "#f7e1c6");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 36; i++) {
    softBlob(ctx, r() * W, r() * H * 0.55, 60 + r() * 110, [255, 255, 255], 0.28);
  }
  for (let i = 0; i < 14; i++) {
    softBlob(ctx, r() * W, H * 0.5 + r() * H * 0.5, 80 + r() * 120, [247, 184, 200], 0.1);
  }
  return toTexture(canvas);
}

// ---------- Ground: a meadow of grass strokes with dappled light ----------
export function makeGroundTexture(): THREE.CanvasTexture {
  const size = 1024;
  const { canvas, ctx } = newCanvas(size, size);
  const r = makeRandom(11);

  ctx.fillStyle = "#b9d194";
  ctx.fillRect(0, 0, size, size);

  const greens = ["#a9c98a", "#9bbd7a", "#c5da9c", "#d6e3a4", "#8fb26e", "#b4d08c", "#e3e9b0"];
  for (let i = 0; i < 9000; i++) {
    dab(
      ctx,
      r() * size,
      r() * size,
      2 + r() * 3,
      7 + r() * 14,
      -Math.PI / 2 + (r() - 0.5) * 1.0,
      pick(r, greens),
      0.25 + r() * 0.4
    );
  }

  // warm patches of sunlight and cool patches of shade
  for (let i = 0; i < 14; i++) {
    softBlob(ctx, r() * size, r() * size, 70 + r() * 110, [255, 244, 190], 0.3);
  }
  for (let i = 0; i < 10; i++) {
    softBlob(ctx, r() * size, r() * size, 70 + r() * 110, [110, 150, 140], 0.16);
  }

  // fade the outer edge to nothing, like a watercolour vignette
  ctx.globalCompositeOperation = "destination-in";
  const mask = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  mask.addColorStop(0, "rgba(0,0,0,1)");
  mask.addColorStop(0.7, "rgba(0,0,0,1)");
  mask.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = "source-over";

  return toTexture(canvas);
}

// ---------- Picnic blanket: a wobbly-edged pink gingham ----------
export function makeBlanketTexture(): THREE.CanvasTexture {
  const size = 1024;
  const { canvas, ctx } = newCanvas(size, size);
  const r = makeRandom(23);

  // a slightly wobbly circle, like it was cut by hand
  const tracePath = () => {
    ctx.beginPath();
    const steps = 160;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const rad = 486 + Math.sin(a * 5) * 5 + Math.sin(a * 11 + 1) * 4;
      const x = 512 + Math.cos(a) * rad;
      const y = 512 + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  };

  ctx.save();
  tracePath();
  ctx.clip();

  ctx.fillStyle = "#fbf0df";
  ctx.fillRect(0, 0, size, size);

  // gingham bands: each is several see-through strokes, slightly misaligned
  for (let p = 32; p < size; p += 128) {
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = "rgba(238,140,168,0.14)";
      ctx.fillRect(0, p + (r() - 0.5) * 8, size, 64 + (r() - 0.5) * 8);
      ctx.fillRect(p + (r() - 0.5) * 8, 0, 64 + (r() - 0.5) * 8, size);
    }
  }

  // paper-like speckle
  for (let i = 0; i < 2500; i++) {
    dab(
      ctx,
      r() * size,
      r() * size,
      3 + r() * 8,
      2 + r() * 4,
      r() * Math.PI,
      pick(r, ["#fff7ea", "#f6c9d4", "#ffffff"]),
      0.12 + r() * 0.15
    );
  }

  // sunlight and shade
  for (let i = 0; i < 8; i++) {
    softBlob(ctx, r() * size, r() * size, 80 + r() * 100, [255, 244, 190], 0.28);
  }
  for (let i = 0; i < 6; i++) {
    softBlob(ctx, r() * size, r() * size, 80 + r() * 100, [150, 120, 140], 0.1);
  }
  ctx.restore();

  // a painted edge
  ctx.globalAlpha = 1;
  ctx.lineWidth = 12;
  ctx.strokeStyle = "rgba(222,120,150,0.55)";
  tracePath();
  ctx.stroke();

  return toTexture(canvas);
}

// ---------- Bush: a mass of leaf dabs, dotted with blossom ----------
export function makeBushTexture(seed: number, flowerColours: string[]): THREE.CanvasTexture {
  const W = 768;
  const H = 640;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(seed);

  const cx = W / 2;
  const cy = H * 0.58;
  const rx = W * 0.43;
  const ry = H * 0.38;

  const dark = ["#5f8a55", "#6f9a5a", "#4f7d54"];
  const mid = ["#7fa86a", "#8fb26e", "#86b070"];
  const light = ["#a9c98a", "#c5da9c", "#d6e3a4"];

  // leaves: lighter at the top, darker at the bottom
  for (let i = 0; i < 2600; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const t = (y - (cy - ry)) / (ry * 2); // 0 at the top, 1 at the bottom
    let pool = t > 0.66 ? dark : t > 0.33 ? mid : light;
    if (r() < 0.25) pool = mid;
    dab(ctx, x, y, 12 + r() * 18, 7 + r() * 10, r() * Math.PI, pick(r, pool), 0.5 + r() * 0.4);
  }

  // blossom: five petals around a yellow middle
  for (let i = 0; i < 60; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 0.85;
    const x = cx + Math.cos(a) * rx * d;
    const y = cy - ry * 0.15 + Math.sin(a) * ry * d * 0.8;
    const colour = pick(r, flowerColours);
    for (let k = 0; k < 5; k++) {
      const ang = (k / 5) * Math.PI * 2 + r();
      dab(ctx, x + Math.cos(ang) * 7, y + Math.sin(ang) * 7, 8, 5, ang, colour, 0.92);
    }
    dab(ctx, x, y, 4, 4, 0, "#f3d98a", 0.95);
  }

  return toTexture(canvas);
}

// ---------- Tree canopy: a big cloud of leaves and blossom ----------
export function makeCanopyTexture(seed: number): THREE.CanvasTexture {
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

  for (let i = 0; i < 4600; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    const x = cx + Math.cos(a) * rx * d;
    const y = cy + Math.sin(a) * ry * d;
    const t = (y - (cy - ry)) / (ry * 2);
    let pool = t > 0.62 ? dark : t > 0.3 ? mid : light;
    if (r() < 0.3) pool = mid;
    dab(ctx, x, y, 16 + r() * 26, 9 + r() * 14, r() * Math.PI, pick(r, pool), 0.45 + r() * 0.4);
  }

  // sun-struck leaves and a few blossoms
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
      pick(r, ["#f1f0b8", "#f7b8c8", "#fbd5de"]),
      0.5 + r() * 0.3
    );
  }
  return toTexture(canvas);
}

// ---------- Tree trunk ----------
export function makeTrunkTexture(): THREE.CanvasTexture {
  const W = 256;
  const H = 768;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(41);

  const browns = ["#7a5a48", "#8a6a55", "#6a4a3c", "#9a7a62"];
  for (let i = 0; i < 1800; i++) {
    const y = r() * H;
    const half = 40 + (y / H) * 28; // wider at the bottom
    const x = W / 2 + (r() - 0.5) * 2 * half;
    dab(ctx, x, y, 3 + r() * 5, 14 + r() * 22, (r() - 0.5) * 0.3, pick(r, browns), 0.5 + r() * 0.4);
  }
  // a little moss
  for (let i = 0; i < 160; i++) {
    const y = r() * H;
    const half = 40 + (y / H) * 28;
    dab(ctx, W / 2 - half * 0.7 * r(), y, 5 + r() * 6, 8 + r() * 10, r(), pick(r, ["#8fb26e", "#a9c98a"]), 0.5);
  }
  return toTexture(canvas);
}

// ---------- A single wildflower on a stem ----------
export function makeFlowerTexture(colour: string): THREE.CanvasTexture {
  const W = 256;
  const H = 384;
  const { canvas, ctx } = newCanvas(W, H);

  ctx.strokeStyle = "#6f9a5a";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(128, 380);
  ctx.quadraticCurveTo(110, 250, 128, 100);
  ctx.stroke();

  dab(ctx, 106, 270, 26, 10, -0.6, "#7fa86a", 0.9);
  dab(ctx, 150, 220, 26, 10, 0.6, "#8fb26e", 0.9);

  for (let k = 0; k < 7; k++) {
    const ang = (k / 7) * Math.PI * 2;
    dab(ctx, 128 + Math.cos(ang) * 24, 90 + Math.sin(ang) * 24, 22, 12, ang, colour, 0.92);
  }
  dab(ctx, 128, 90, 13, 13, 0, "#f0cf7a", 1);
  return toTexture(canvas);
}

// ---------- A little spotted mushroom ----------
export function makeMushroomTexture(): THREE.CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(57);

  // stem
  for (let i = 0; i < 120; i++) {
    dab(ctx, 128 + (r() - 0.5) * 34, 185 + (r() - 0.5) * 80, 10, 22, 0, pick(r, ["#f5ddc0", "#ecd0b0", "#fbe8d0"]), 0.7);
  }
  // cap: the top half of an oval
  for (let i = 0; i < 260; i++) {
    const a = Math.PI + r() * Math.PI;
    const d = Math.sqrt(r());
    const x = 128 + Math.cos(a) * 92 * d;
    const y = 150 + Math.sin(a) * 62 * d;
    dab(ctx, x, y, 12 + r() * 10, 8 + r() * 6, r() * Math.PI, pick(r, ["#e0607e", "#d85070", "#ea7a92"]), 0.6);
  }
  // spots
  const spots: [number, number][] = [[95, 120], [140, 105], [165, 135], [120, 140], [80, 145]];
  for (const [x, y] of spots) dab(ctx, x, y, 9, 7, 0, "#fbe8d0", 0.95);

  return toTexture(canvas);
}

// ---------- A strawberry ----------
export function makeStrawberryTexture(): THREE.CanvasTexture {
  const S = 128;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(71);

  for (let i = 0; i < 90; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    dab(ctx, 64 + Math.cos(a) * 32 * d, 78 + Math.sin(a) * 36 * d, 9, 7, r() * 3, pick(r, ["#e0526a", "#d8405a", "#ea6a7e"]), 0.7);
  }
  for (let i = 0; i < 16; i++) {
    dab(ctx, 64 + (r() - 0.5) * 50, 78 + (r() - 0.5) * 56, 1.6, 2.4, 0, "#f6dd8a", 0.9);
  }
  for (let k = 0; k < 5; k++) {
    const ang = (k / 5) * Math.PI * 2;
    dab(ctx, 64 + Math.cos(ang) * 12, 40 + Math.sin(ang) * 6, 12, 5, ang, "#6f9a5a", 0.95);
  }
  return toTexture(canvas);
}

// ---------- A soft shadow blob to sit under things ----------
export function makeShadowTexture(): THREE.CanvasTexture {
  const S = 128;
  const { canvas, ctx } = newCanvas(S, S);
  softBlob(ctx, S / 2, S / 2, S / 2, [70, 90, 60], 0.42);
  return toTexture(canvas);
}

// ---------- A tiny golden star that floats in the air ----------
export function makeStarTexture(): THREE.CanvasTexture {
  const S = 128;
  const { canvas, ctx } = newCanvas(S, S);
  softBlob(ctx, 64, 64, 60, [255, 225, 140], 0.5);

  ctx.globalAlpha = 1;
  ctx.fillStyle = "#f2c14e";
  ctx.strokeStyle = "#b98a2a";
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 - Math.PI / 2;
    const rad = i % 2 === 0 ? 26 : 8;
    const x = 64 + Math.cos(ang) * rad;
    const y = 64 + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  return toTexture(canvas);
}

// ---------- A painted fabric / paint surface (for cushions, lid) ----------
export function makeSurfaceTexture(base: string, accents: string[], seed: number): THREE.CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(seed);

  ctx.fillStyle = base;
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 600; i++) {
    dab(ctx, r() * S, r() * S, 6 + r() * 12, 3 + r() * 6, r() * Math.PI, pick(r, accents), 0.2 + r() * 0.25);
  }
  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

// ---------- Woven wicker (for the basket) ----------
export function makeWickerTexture(): THREE.CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(88);

  ctx.fillStyle = "#cf9a5c";
  ctx.fillRect(0, 0, S, S);

  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 5; col++) {
      const x = col * 64 + (row % 2) * 32 - 32;
      ctx.globalAlpha = 1;
      ctx.fillStyle = (row + col) % 2 === 0 ? "#d9a966" : "#c4904f";
      ctx.fillRect(x + 2, row * 32 + 3, 60, 26);
    }
  }
  // dark grooves between the strands
  ctx.fillStyle = "#8a5a30";
  for (let row = 0; row <= 8; row++) {
    ctx.globalAlpha = 0.5;
    ctx.fillRect(0, row * 32 - 1, S, 3);
  }
  for (let i = 0; i < 300; i++) {
    dab(ctx, r() * S, r() * S, 4 + r() * 8, 2 + r() * 3, r() * 3, pick(r, ["#e8c07f", "#a8703a"]), 0.25);
  }

  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(7, 1.5);
  return texture;
}
export { dab, softBlob, newCanvas, toTexture, pick };