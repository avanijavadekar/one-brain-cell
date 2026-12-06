import { useEffect, useState } from "react";
import * as THREE from "three";
import { renderToStaticMarkup } from "react-dom/server";
import Brain from "../../components/Brain/Brain";
import type { ExpressionName } from "../../components/Brain/expressions";
import type { BrainLook } from "../../components/Brain/accessories";
import { dab, makeRandom, newCanvas, pick, toTexture } from "./painting";

// The frame we photograph the brain in. It's bigger than the brain's own
// 200 x 230 space, so tall hats (like the party hat) don't get cut off.
export const BRAIN_PICTURE = { x: -20, y: -32, width: 240, height: 272 };
const PIXEL_W = 480;
const PIXEL_H = 544; // keeps the same shape as the frame above

// ---------- A brain, as a picture ----------
function brainToSvg(expression: ExpressionName, look: BrainLook): string {
  let svg = renderToStaticMarkup(
    <Brain expression={expression} look={look} size={PIXEL_W} animated={false} />
  );
  // Make it a standalone picture: add its "language" tag, swap the frame, set a size
  svg = svg
    .replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ')
    .replace(
      'viewBox="0 0 200 230"',
      `viewBox="${BRAIN_PICTURE.x} ${BRAIN_PICTURE.y} ${BRAIN_PICTURE.width} ${BRAIN_PICTURE.height}"`
    )
    .replace(` width="${PIXEL_W}"`, ` width="${PIXEL_W}" height="${PIXEL_H}"`);
  return svg;
}

function svgToTexture(svg: string): Promise<THREE.CanvasTexture> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const { canvas, ctx } = newCanvas(PIXEL_W, PIXEL_H);
      ctx.drawImage(img, 0, 0, PIXEL_W, PIXEL_H);
      resolve(toTexture(canvas));
    };
    img.onerror = () => reject(new Error("Could not draw the brain picture"));
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  });
}

// Paint each look once, then share it between every seat that needs it
const brainCache = new Map<string, Promise<THREE.CanvasTexture>>();

export function useBrainTexture(expression: ExpressionName, look: BrainLook) {
  const { headwear, eyewear, neckwear } = look;
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    const key = `${expression}|${headwear}|${eyewear}|${neckwear}`;
    let promise = brainCache.get(key);
    if (!promise) {
      promise = svgToTexture(brainToSvg(expression, { headwear, eyewear, neckwear }));
      brainCache.set(key, promise);
    }
    promise
      .then((t) => {
        if (!cancelled) setTexture(t);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [expression, headwear, eyewear, neckwear]);

  return texture;
}

// ---------- Name tags: a little painted card with handwriting ----------
function tagPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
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

async function makeNameTag(name: string): Promise<THREE.CanvasTexture> {
  // Wait for the handwriting font to be ready before painting with it
  try {
    await document.fonts.load("700 48px Kalam");
  } catch {
    // if it fails we simply use a fallback handwriting font
  }

  const W = 512;
  const H = 128;
  const { canvas, ctx } = newCanvas(W, H);
  const r = makeRandom(name.length * 31 + 7);

  // the card, with painted strokes kept inside it
  ctx.fillStyle = "#f9dbbd";
  tagPath(ctx, 10, 14, 492, 100, 36);
  ctx.fill();
  ctx.save();
  tagPath(ctx, 10, 14, 492, 100, 36);
  ctx.clip();
  for (let i = 0; i < 120; i++) {
    dab(
      ctx,
      10 + r() * 492,
      14 + r() * 100,
      8 + r() * 14,
      3 + r() * 5,
      r() * Math.PI,
      pick(r, ["#fbe8d0", "#f3c9a6", "#ffffff"]),
      0.25
    );
  }
  ctx.restore();

  ctx.globalAlpha = 1;
  ctx.strokeStyle = "#3a1f2b";
  ctx.lineWidth = 7;
  ctx.lineJoin = "round";
  tagPath(ctx, 10, 14, 492, 100, 36);
  ctx.stroke();

  // the name, shrunk if it's long so it always fits
  let size = 58;
  ctx.font = `700 ${size}px Kalam, cursive`;
  while (ctx.measureText(name).width > 420 && size > 24) {
    size -= 2;
    ctx.font = `700 ${size}px Kalam, cursive`;
  }
  ctx.fillStyle = "#3a1f2b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, W / 2, H / 2 + 4);

  return toTexture(canvas);
}

const tagCache = new Map<string, Promise<THREE.CanvasTexture>>();

export function useNameTagTexture(name: string) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let promise = tagCache.get(name);
    if (!promise) {
      promise = makeNameTag(name);
      tagCache.set(name, promise);
    }
    promise
      .then((t) => {
        if (!cancelled) setTexture(t);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [name]);

  return texture;
}