import "./Brain.css";
import { expressions, OUTLINE } from "./expressions";
import type { ExpressionName } from "./expressions";
import { findAccessory, emptyLook } from "./accessories";
import type { BrainLook } from "./accessories";

// Each bump of the brain: [centre x, centre y, radius]
const bumps: [number, number, number][] = [
  [62, 62, 26],
  [100, 50, 28],
  [138, 62, 26],
  [42, 100, 26],
  [158, 100, 26],
  [100, 100, 60],
  [62, 138, 26],
  [138, 138, 26],
  [100, 148, 28],
];

const BODY = "#f7a8b8";
const FOLD = "#e27c98";
const BLUSH = "#ff8fa3";

type BrainProps = {
  expression?: ExpressionName; // which face to show
  look?: BrainLook; // which accessories to wear
  size?: number; // width in pixels
  animated?: boolean; // breathing and blinking on or off
};

function Brain({
  expression = "happy",
  look = emptyLook,
  size = 200,
  animated = true,
}: BrainProps) {
  const headwear = findAccessory(look.headwear);
  const eyewear = findAccessory(look.eyewear);
  const neckwear = findAccessory(look.neckwear);

  return (
    <svg
      className={`brain ${animated ? "brain--animated" : ""}`}
      viewBox="0 0 200 230"
      width={size}
      role="img"
      aria-label={`Brain looking ${expression}`}
    >
      {/* Soft shadow on the ground */}
      <ellipse cx={100} cy={217} rx={46} ry={6} fill="rgba(64, 32, 57, 0.25)" />

      <g className="brain__figure">
        {/* Legs and feet (drawn first so the body sits on top) */}
        <path d="M82 168 L82 204" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
        <path d="M118 168 L118 204" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
        <ellipse cx={76} cy={208} rx={12} ry={6} fill={OUTLINE} />
        <ellipse cx={124} cy={208} rx={12} ry={6} fill={OUTLINE} />

        {/* Arms and hands */}
        <path d="M48 112 Q28 112 22 132" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
        <path d="M152 112 Q172 112 178 132" fill="none" stroke={OUTLINE} strokeWidth={6} strokeLinecap="round" />
        <circle cx={22} cy={133} r={6} fill={OUTLINE} />
        <circle cx={178} cy={133} r={6} fill={OUTLINE} />

        {/* Body, step 1: outlined circles */}
        {bumps.map(([cx, cy, r], i) => (
          <circle key={`outline-${i}`} cx={cx} cy={cy} r={r} fill={BODY} stroke={OUTLINE} strokeWidth={10} />
        ))}
        {/* Body, step 2: fill-only circles hide the lines between bumps */}
        {bumps.map(([cx, cy, r], i) => (
          <circle key={`fill-${i}`} cx={cx} cy={cy} r={r} fill={BODY} />
        ))}

        {/* Brain folds */}
        <g fill="none" stroke={FOLD} strokeWidth={4} strokeLinecap="round">
          <path d="M100 54 Q92 70 100 84 Q108 98 100 112" />
          <path d="M62 70 Q74 66 78 80" />
          <path d="M138 70 Q126 66 122 80" />
          <path d="M60 148 Q72 150 78 142" />
          <path d="M140 148 Q128 150 122 142" />
        </g>

        {/* Blush */}
        <ellipse cx={60} cy={118} rx={10} ry={6} fill={BLUSH} opacity={0.6} />
        <ellipse cx={140} cy={118} rx={10} ry={6} fill={BLUSH} opacity={0.6} />

        {/* The face changes depending on the expression */}
        <g className="brain__face">{expressions[expression]}</g>

        {/* Accessories sit on top, each in its own layer */}
        {neckwear && <g className="brain__accessory">{neckwear.art}</g>}
        {eyewear && <g className="brain__accessory">{eyewear.art}</g>}
        {headwear && <g className="brain__accessory">{headwear.art}</g>}
      </g>
    </svg>
  );
}

export default Brain;