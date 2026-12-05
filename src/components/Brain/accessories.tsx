import type { ReactElement } from "react";
import { OUTLINE } from "./expressions";

export type AccessoryCategory = "headwear" | "eyewear" | "neckwear";

export type Accessory = {
  id: string;
  name: string;
  category: AccessoryCategory;
  art: ReactElement;
};

// The choices that make up one player's brain
export type BrainLook = {
  headwear: string | null; // an accessory id, or null for none
  eyewear: string | null;
  neckwear: string | null;
};

export const emptyLook: BrainLook = {
  headwear: null,
  eyewear: null,
  neckwear: null,
};

export const accessories: Accessory[] = [
  // ---------------- HEADWEAR ----------------
  {
    id: "bow",
    name: "Bow",
    category: "headwear",
    art: (
      <g>
        <path
          d="M118 38 Q94 14 98 42 Q96 66 118 46 Z"
          fill="#d85ca8"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M118 38 Q142 14 138 42 Q140 66 118 46 Z"
          fill="#d85ca8"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx={118} cy={42} r={8} fill="#b83d8c" stroke={OUTLINE} strokeWidth={4} />
      </g>
    ),
  },
  {
    id: "party-hat",
    name: "Party hat",
    category: "headwear",
    art: (
      <g>
        <path
          d="M100 -6 L130 44 Q100 54 70 44 Z"
          fill="#68c5db"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M88 26 L112 26" stroke="#f9dbbd" strokeWidth={5} strokeLinecap="round" />
        <path d="M80 40 L120 40" stroke="#e8b86d" strokeWidth={5} strokeLinecap="round" />
        <circle cx={100} cy={-8} r={7} fill="#e8b86d" stroke={OUTLINE} strokeWidth={4} />
      </g>
    ),
  },
  {
    id: "crown",
    name: "Crown",
    category: "headwear",
    art: (
      <g>
        <path
          d="M72 50 L68 16 L86 32 L100 10 L114 32 L132 16 L128 50 Q100 58 72 50 Z"
          fill="#e8b86d"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx={100} cy={38} r={5} fill="#d85ca8" stroke={OUTLINE} strokeWidth={3} />
      </g>
    ),
  },

  // ---------------- EYEWEAR ----------------
  {
    id: "round-glasses",
    name: "Round glasses",
    category: "eyewear",
    art: (
      <g fill="none" stroke={OUTLINE} strokeWidth={4}>
        <circle cx={78} cy={100} r={17} fill="rgba(255,255,255,0.25)" />
        <circle cx={122} cy={100} r={17} fill="rgba(255,255,255,0.25)" />
        <path d="M95 99 Q100 94 105 99" strokeLinecap="round" />
        <path d="M61 98 L48 94" strokeLinecap="round" />
        <path d="M139 98 L152 94" strokeLinecap="round" />
      </g>
    ),
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    category: "eyewear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M58 92 L96 92 L92 112 Q86 118 74 118 Q62 116 60 106 Z" fill="#2b1a26" />
        <path d="M104 92 L142 92 L140 106 Q138 116 126 118 Q114 118 108 112 Z" fill="#2b1a26" />
        <path d="M96 94 L104 94" fill="none" />
        <path d="M62 100 L74 96" stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.55} />
        <path d="M108 100 L120 96" stroke="#ffffff" strokeWidth={3} fill="none" opacity={0.55} />
      </g>
    ),
  },
  {
    id: "star-glasses",
    name: "Star glasses",
    category: "eyewear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" fill="#e8b86d">
        <path d="M78 80 L84 94 L99 95 L88 105 L92 120 L78 112 L64 120 L68 105 L57 95 L72 94 Z" />
        <path d="M122 80 L128 94 L143 95 L132 105 L136 120 L122 112 L108 120 L112 105 L101 95 L116 94 Z" />
      </g>
    ),
  },

  // ---------------- NECKWEAR ----------------
  {
    id: "bow-tie",
    name: "Bow tie",
    category: "neckwear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round">
        <path d="M100 160 L74 148 L74 172 Z" fill="#68c5db" />
        <path d="M100 160 L126 148 L126 172 Z" fill="#68c5db" />
        <circle cx={100} cy={160} r={7} fill="#3b9db8" />
      </g>
    ),
  },
];

// Quick lookup: find an accessory by its id
export function findAccessory(id: string | null): Accessory | undefined {
  if (id === null) return undefined;
  return accessories.find((a) => a.id === id);
}

// All accessories of one kind (used to build the picker buttons)
export function accessoriesIn(category: AccessoryCategory): Accessory[] {
  return accessories.filter((a) => a.category === category);
}