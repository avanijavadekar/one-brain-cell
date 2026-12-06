// Shared timing for the basket reveal.
// A tap records the moment it happened. The basket, the glow and the napkin
// each work out their own pose from "seconds since the tap".

export type RevealState = { startedAt: number | null };
export type RevealRef = { current: RevealState };

// Everything the 3D scene needs to run the reveal
export type RevealProps = {
  reveal: RevealRef;
  question: string;
  canTap: boolean; // true while the basket is waiting to be tapped
  onTap: () => void;
  onRevealed: () => void; // called once the napkin has finished unfolding
};

// Respect "reduce motion": the sequence skips straight to the end
export const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const SPEED = reduceMotion ? 100 : 1;

// When each step happens, in seconds after the tap. Edit these to change the feel.
export const TIMES = {
  wiggleEnd: 0.9, // the basket shakes from 0 to here
  lidStart: 0.75, // the lid starts opening a little before the shaking ends
  lidEnd: 1.5,
  riseStart: 1.4, // the folded napkin floats out
  riseEnd: 2.6,
  unfoldStart: 2.4, // it flips open
  unfoldEnd: 3.4,
  done: 3.5, // the question panel appears
};

export const now = () => performance.now() / 1000;

export function startReveal(reveal: RevealRef) {
  reveal.current.startedAt = now();
}

export function resetReveal(reveal: RevealRef) {
  reveal.current.startedAt = null;
}

// Seconds since the tap, or null if nobody has tapped yet
export function secondsSinceTap(reveal: RevealRef): number | null {
  const started = reveal.current.startedAt;
  return started === null ? null : (now() - started) * SPEED;
}

// ---------- Easing: ways to make movement feel natural ----------
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// How far through a step are we? 0 before it starts, 1 after it ends.
export const segment = (t: number, start: number, end: number) =>
  clamp01((t - start) / (end - start));

export const easeInOut = (k: number) => k * k * (3 - 2 * k);
export const easeOutCubic = (k: number) => 1 - Math.pow(1 - k, 3);
// Overshoots slightly, then settles. Good for lids and pops.
export const easeOutBack = (k: number) =>
  1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2);