import { OUTLINE } from "../expressions";
import type { Accessory } from "../accessories";

export const headwear: Accessory[] = [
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
  {
    id: "flower",
    name: "Flower",
    category: "headwear",
    art: (
      <g stroke={OUTLINE} strokeWidth={3.5} strokeLinejoin="round">
        {/* leaf */}
        <path d="M112 46 Q100 54 95 45 Q104 38 112 46 Z" fill="#a9c98a" />
        {/* five petals */}
        <circle cx={133} cy={36} r={8.5} fill="#f9dbbd" />
        <circle cx={125.4} cy={46.5} r={8.5} fill="#f9dbbd" />
        <circle cx={113.1} cy={42.5} r={8.5} fill="#f9dbbd" />
        <circle cx={113.1} cy={29.5} r={8.5} fill="#f9dbbd" />
        <circle cx={125.4} cy={25.5} r={8.5} fill="#f9dbbd" />
        {/* middle */}
        <circle cx={122} cy={36} r={6.5} fill="#e8b86d" />
      </g>
    ),
  },
  {
    id: "beret",
    name: "Beret",
    category: "headwear",
    art: (
      <g transform="rotate(-8 100 40)" stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        <path d="M62 48 Q58 20 100 18 Q146 18 140 48 Q100 58 62 48 Z" fill="#9b287b" />
        <path d="M100 18 L104 10" fill="none" />
        <circle cx={105} cy={9} r={4} fill="#9b287b" />
        <path d="M70 44 Q100 52 132 44" fill="none" stroke="#7a1d60" strokeWidth={3} />
      </g>
    ),
  },
  {
    id: "bucket-hat",
    name: "Bucket hat",
    category: "headwear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        {/* brim first, dome on top */}
        <path d="M52 46 Q100 40 148 46 Q152 58 100 62 Q48 58 52 46 Z" fill="#8fb26e" />
        <path d="M68 46 Q66 14 100 14 Q134 14 132 46 Q100 52 68 46 Z" fill="#a9c98a" />
        <path d="M69 38 Q100 46 131 38" fill="none" stroke="#f9dbbd" strokeWidth={5} />
      </g>
    ),
  },
  {
    id: "cowboy-hat",
    name: "Cowboy hat",
    category: "headwear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        {/* wide brim with curled-up ends */}
        <path
          d="M46 50 Q58 58 100 58 Q142 58 154 50 Q150 40 138 46 Q100 52 62 46 Q50 40 46 50 Z"
          fill="#c98a4b"
        />
        {/* crown with a dent in the top */}
        <path
          d="M70 48 Q66 22 80 16 Q92 24 100 20 Q108 24 120 16 Q134 22 130 48 Q100 54 70 48 Z"
          fill="#d9a05e"
        />
        <path d="M71 40 Q100 47 129 40" fill="none" stroke="#5c164e" strokeWidth={5} />
      </g>
    ),
  },
];