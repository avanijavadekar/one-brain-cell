import { expressions, OUTLINE } from "./expressions";
import type { ExpressionName } from "./expressions";
import type { Accessory, AccessoryCategory } from "./accessories";

const BODY = "#f7a8b8";

// Which part of the brain to zoom into for each kind of tile
const crops: Record<AccessoryCategory | "face", string> = {
  headwear: "45 -22 110 100",
  eyewear: "40 70 120 70",
  neckwear: "50 128 100 70",
  face: "40 35 130 120",
};

// A little piece of brain behind the item, so it looks worn, not floating.
// Same trick as the real brain: outlines first, then fills on top.
function BrainPatch() {
  return (
    <g>
      <circle cx={100} cy={100} r={60} fill={BODY} stroke={OUTLINE} strokeWidth={8} />
      <circle cx={100} cy={148} r={28} fill={BODY} stroke={OUTLINE} strokeWidth={8} />
      <circle cx={100} cy={100} r={60} fill={BODY} />
      <circle cx={100} cy={148} r={28} fill={BODY} />
    </g>
  );
}

export function AccessoryThumb({ accessory }: { accessory: Accessory }) {
  return (
    <svg className="tile__art" viewBox={crops[accessory.category]} aria-hidden="true">
      <BrainPatch />
      {accessory.art}
    </svg>
  );
}

export function ExpressionThumb({ name }: { name: ExpressionName }) {
  return (
    <svg className="tile__art" viewBox={crops.face} aria-hidden="true">
      <BrainPatch />
      {expressions[name]}
    </svg>
  );
}

// The "nothing" tile: a dashed circle with a slash through it
export function NoneThumb() {
  return (
    <svg className="tile__art" viewBox="0 0 100 100" aria-hidden="true">
      <circle
        cx={50}
        cy={50}
        r={26}
        fill="none"
        stroke={OUTLINE}
        strokeWidth={5}
        strokeDasharray="8 7"
        strokeLinecap="round"
      />
      <path d="M32 68 L68 32" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round" />
    </svg>
  );
}