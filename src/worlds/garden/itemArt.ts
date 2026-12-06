import type { CanvasTexture } from "three";
import { dab, makeRandom, newCanvas, pick, softBlob, toTexture } from "./painting";

// ---------- A hanging lantern: twig, cord, glowing glass ----------
// The top of this picture is where the cord is tied on.
export function makeLanternTexture(): CanvasTexture {
  const W = 256;
  const H = 640;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(131);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // warm glow behind the lantern
  softBlob(ctx, 128, 405, 125, [255, 214, 120], 0.6);
  softBlob(ctx, 128, 405, 70, [255, 236, 170], 0.7);

  // the twig it hangs from
  ctx.strokeStyle = "#6a4a3c";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(10, 44);
  ctx.quadraticCurveTo(128, 14, 246, 40);
  ctx.stroke();

  // leaves along the twig
  const greens = ["#7fa86a", "#8fb26e", "#a9c98a", "#6f9a5a"];
  for (let i = 0; i < 30; i++) {
    const x = 10 + r() * 236;
    const t = (x - 10) / 236;
    const y = (1 - t) * (1 - t) * 44 + 2 * (1 - t) * t * 14 + t * t * 40;
    dab(ctx, x, y + (r() - 0.5) * 16, 14, 7, r() * Math.PI, pick(r, greens), 0.9);
  }

  // the cord
  ctx.strokeStyle = "#7a5a48";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(128, 30);
  ctx.lineTo(128, 294);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(128, 300, 7, 0, Math.PI * 2);
  ctx.stroke();

  // metal cap
  ctx.fillStyle = "#7a5a48";
  ctx.strokeStyle = "#4f3a32";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(88, 340);
  ctx.lineTo(168, 340);
  ctx.lineTo(148, 308);
  ctx.lineTo(108, 308);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // glowing glass
  const glass = ctx.createRadialGradient(128, 412, 4, 128, 412, 74);
  glass.addColorStop(0, "#fff6cf");
  glass.addColorStop(0.6, "#ffe08a");
  glass.addColorStop(1, "#f2b95a");
  ctx.fillStyle = glass;
  ctx.strokeStyle = "#7a5a48";
  ctx.beginPath();
  ctx.moveTo(90, 340);
  ctx.lineTo(166, 340);
  ctx.quadraticCurveTo(182, 410, 160, 478);
  ctx.lineTo(96, 478);
  ctx.quadraticCurveTo(74, 410, 90, 340);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // the flame
  softBlob(ctx, 128, 420, 34, [255, 250, 225], 0.9);
  ctx.fillStyle = "#fffbe8";
  ctx.beginPath();
  ctx.ellipse(128, 422, 8, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // frame bars
  ctx.strokeStyle = "rgba(122,90,72,0.8)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(112, 342);
  ctx.lineTo(108, 476);
  ctx.moveTo(144, 342);
  ctx.lineTo(148, 476);
  ctx.stroke();

  // base
  ctx.fillStyle = "#7a5a48";
  ctx.strokeStyle = "#4f3a32";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(92, 478);
  ctx.lineTo(164, 478);
  ctx.lineTo(158, 496);
  ctx.lineTo(98, 496);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  return toTexture(canvas);
}

// ---------- A sky-blue teapot with a crescent moon ----------
export function makeTeapotTexture(): CanvasTexture {
  const S = 256;
  const { canvas, ctx } = newCanvas(S, S);
  const r = makeRandom(137);
  const blue = "#8cc6dc";
  const edge = "#5b8fa6";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // handle (dark line first, lighter line on top)
  ctx.strokeStyle = edge;
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(46, 160);
  ctx.quadraticCurveTo(4, 162, 12, 198);
  ctx.quadraticCurveTo(20, 230, 54, 216);
  ctx.stroke();
  ctx.strokeStyle = "#9bd0e2";
  ctx.lineWidth = 10;
  ctx.stroke();

  // spout
  ctx.fillStyle = blue;
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(188, 176);
  ctx.quadraticCurveTo(228, 176, 240, 126);
  ctx.lineTo(226, 120);
  ctx.quadraticCurveTo(214, 156, 186, 156);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // body
  ctx.beginPath();
  ctx.ellipse(120, 186, 78, 58, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // crescent moon: a cream circle with a blue circle bitten out of it
  ctx.fillStyle = "#f9dbbd";
  ctx.beginPath();
  ctx.arc(120, 190, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = blue;
  ctx.beginPath();
  ctx.arc(129, 183, 18, 0, Math.PI * 2);
  ctx.fill();

  // tiny honey stars
  const stars: [number, number][] = [[78, 164], [162, 208], [84, 216], [166, 164]];
  for (const [x, y] of stars) dab(ctx, x, y, 5, 5, 0.8, "#e8b86d", 0.95);

  // painterly strokes, kept inside the body
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(120, 186, 78, 58, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 160; i++) {
    dab(
      ctx,
      40 + r() * 160,
      126 + r() * 120,
      6 + r() * 10,
      3 + r() * 5,
      r() * Math.PI,
      pick(r, ["#a8d4e4", "#7ab4cc", "#9bd0e2", "#ffffff"]),
      0.16
    );
  }
  softBlob(ctx, 88, 154, 46, [255, 255, 255], 0.3); // light on the upper left
  softBlob(ctx, 168, 226, 54, [60, 100, 130], 0.2); // shade on the lower right
  ctx.restore();

  // lid and knob
  ctx.fillStyle = "#a8d4e4";
  ctx.strokeStyle = edge;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(120, 130, 40, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#e8b86d";
  ctx.strokeStyle = "#b98a2a";
  ctx.beginPath();
  ctx.arc(120, 116, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  return toTexture(canvas);
}

// ---------- A glass jug of lemonade with lemon slices ----------
export function makeJugTexture(): CanvasTexture {
  const W = 256;
  const H = 320;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(149);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(66, 118);
    ctx.lineTo(190, 118);
    ctx.quadraticCurveTo(204, 118, 204, 134);
    ctx.lineTo(204, 286);
    ctx.quadraticCurveTo(204, 306, 184, 306);
    ctx.lineTo(76, 306);
    ctx.quadraticCurveTo(56, 306, 56, 286);
    ctx.lineTo(56, 134);
    ctx.quadraticCurveTo(56, 118, 66, 118);
    ctx.closePath();
  };

  // handle
  ctx.strokeStyle = "#8fb0a9";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(204, 150);
  ctx.quadraticCurveTo(248, 156, 244, 206);
  ctx.quadraticCurveTo(240, 262, 204, 268);
  ctx.stroke();
  ctx.strokeStyle = "rgba(220,235,231,0.9)";
  ctx.lineWidth = 8;
  ctx.stroke();

  // the glass itself
  ctx.fillStyle = "rgba(228,242,238,0.6)";
  bodyPath();
  ctx.fill();

  // the lemonade and the lemon slices, kept inside the glass
  ctx.save();
  bodyPath();
  ctx.clip();

  ctx.fillStyle = "rgba(247,228,154,0.92)";
  ctx.fillRect(40, 146, 190, 180);
  for (let i = 0; i < 200; i++) {
    dab(
      ctx,
      56 + r() * 148,
      146 + r() * 160,
      6 + r() * 12,
      3 + r() * 6,
      r() * Math.PI,
      pick(r, ["#f3d46a", "#fbf0b8", "#f7e49a", "#ffffff"]),
      0.2
    );
  }

  const slice = (x: number, y: number, rad: number) => {
    ctx.fillStyle = "#e8c33a";
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fbec9a";
    ctx.beginPath();
    ctx.arc(x, y, rad - 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f1d25a";
    ctx.lineWidth = 2;
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * (rad - 5), y + Math.sin(a) * (rad - 5));
      ctx.stroke();
    }
  };
  slice(100, 185, 24);
  slice(152, 225, 24);
  slice(102, 268, 24);

  // a bright streak of light down the left side
  dab(ctx, 74, 210, 6, 56, 0, "#ffffff", 0.5);
  ctx.restore();

  // glass outline and rim
  ctx.strokeStyle = "rgba(143,176,169,0.95)";
  ctx.lineWidth = 3.5;
  bodyPath();
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.beginPath();
  ctx.ellipse(130, 118, 74, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.stroke();

  // mint leaves poking out of the top
  const mint: [number, number, number][] = [[120, 100, 0.3], [150, 96, -0.4], [176, 104, 0.6], [100, 106, -0.5]];
  for (const [x, y, a] of mint) dab(ctx, x, y, 15, 8, a, pick(r, ["#7fa86a", "#8fb26e", "#a9c98a"]), 0.95);

  // two little daisies
  const daisy = (x: number, y: number) => {
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2;
      dab(ctx, x + Math.cos(a) * 8, y + Math.sin(a) * 8, 8, 4, a, "#fffaf0", 0.98);
    }
    dab(ctx, x, y, 5, 5, 0, "#e8b86d", 1);
  };
  daisy(96, 90);
  daisy(172, 84);

  return toTexture(canvas);
}

// ---------- A soft wisp of steam ----------
export function makeSteamTexture(): CanvasTexture {
  const W = 128;
  const H = 256;
  const { canvas, ctx } = newCanvas(W, H);
  for (let y = 250; y > 10; y -= 6) {
    const x = 64 + Math.sin(y / 24) * 16;
    const grow = (250 - y) / 250; // wider as it rises
    softBlob(ctx, x, y, 10 + grow * 16, [255, 255, 255], 0.22);
  }
  return toTexture(canvas);
}