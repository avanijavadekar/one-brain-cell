import { OUTLINE } from "../expressions";
import type { Accessory } from "../accessories";

export const eyewear: Accessory[] = [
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
  {
    id: "oversized-glasses",
    name: "Oversized glasses",
    category: "eyewear",
    art: (
      <g fill="none" stroke={OUTLINE} strokeWidth={5} strokeLinecap="round">
        <circle cx={74} cy={100} r={22} fill="rgba(255,255,255,0.25)" />
        <circle cx={126} cy={100} r={22} fill="rgba(255,255,255,0.25)" />
        <path d="M96 98 Q100 93 104 98" />
        <path d="M52 96 L44 92" />
        <path d="M148 96 L156 92" />
      </g>
    ),
  },
  {
    id: "heart-glasses",
    name: "Heart glasses",
    category: "eyewear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" fill="rgba(255,143,163,0.4)">
        <path d="M78 116 C60 104 58 88 68 86 C74 85 78 90 78 93 C78 90 82 85 88 86 C98 88 96 104 78 116 Z" />
        <path d="M122 116 C104 104 102 88 112 86 C118 85 122 90 122 93 C122 90 126 85 132 86 C142 88 140 104 122 116 Z" />
        <path d="M96 94 Q100 90 104 94" fill="none" />
      </g>
    ),
  },
];