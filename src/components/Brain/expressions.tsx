import type { ReactElement } from "react";

// The dark brown used for outlines, eyes and mouths
export const OUTLINE = "#3a1f2b";

export type ExpressionName =
  | "happy"
  | "confused"
  | "shocked"
  | "sleepy"
  | "excited"
  | "laughing";

export const expressionNames: ExpressionName[] = [
  "happy",
  "confused",
  "shocked",
  "sleepy",
  "excited",
  "laughing",
];

// Shared line style for mouths, eyebrows and closed eyes
const line = {
  fill: "none",
  stroke: OUTLINE,
  strokeWidth: 4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

// An open eye with a little white sparkle. The "brain__eye" class makes it blink.
function OpenEye({
  cx,
  cy,
  rx = 7,
  ry = 9,
}: {
  cx: number;
  cy: number;
  rx?: number;
  ry?: number;
}) {
  return (
    <g className="brain__eye">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={OUTLINE} />
      <circle cx={cx + 2} cy={cy - 3} r={2.6} fill="#ffffff" />
    </g>
  );
}

export const expressions: Record<ExpressionName, ReactElement> = {
  happy: (
    <>
      <OpenEye cx={78} cy={100} />
      <OpenEye cx={122} cy={100} />
      <path d="M88 120 Q100 134 112 120" {...line} />
    </>
  ),

  confused: (
    <>
      <OpenEye cx={78} cy={102} />
      <OpenEye cx={122} cy={102} />
      <path d="M68 86 Q78 82 88 88" {...line} />
      <path d="M112 80 Q122 74 132 80" {...line} />
      <path d="M88 126 Q94 119 100 126 T112 126" {...line} />
    </>
  ),

  shocked: (
    <>
      <OpenEye cx={78} cy={100} rx={9} ry={11} />
      <OpenEye cx={122} cy={100} rx={9} ry={11} />
      <path d="M68 80 Q78 74 88 80" {...line} />
      <path d="M112 80 Q122 74 132 80" {...line} />
      <ellipse cx={100} cy={128} rx={7} ry={9} fill={OUTLINE} />
    </>
  ),

  sleepy: (
    <>
      <path d="M69 102 Q78 110 87 102" {...line} />
      <path d="M113 102 Q122 110 131 102" {...line} />
      <path d="M94 124 Q100 129 106 124" {...line} />
      <text x="146" y="62" fontFamily="Kalam, cursive" fontSize="24" fill={OUTLINE}>
        z
      </text>
      <text x="158" y="44" fontFamily="Kalam, cursive" fontSize="16" fill={OUTLINE}>
        z
      </text>
    </>
  ),

  excited: (
    <>
      <OpenEye cx={78} cy={100} rx={9} ry={11} />
      <OpenEye cx={122} cy={100} rx={9} ry={11} />
      <path d="M86 117 Q100 143 114 117 Z" fill={OUTLINE} stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M93 130 Q100 124 107 130 Q100 137 93 130 Z" fill="#ff8fa3" />
    </>
  ),

  laughing: (
    <>
      <path d="M69 104 Q78 93 87 104" {...line} />
      <path d="M113 104 Q122 93 131 104" {...line} />
      <path d="M86 117 Q100 143 114 117 Z" fill={OUTLINE} stroke={OUTLINE} strokeWidth={3} strokeLinejoin="round" />
      <path d="M93 130 Q100 124 107 130 Q100 137 93 130 Z" fill="#ff8fa3" />
    </>
  ),
};