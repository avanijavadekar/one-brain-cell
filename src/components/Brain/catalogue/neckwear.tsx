import { OUTLINE } from "../expressions";
import type { Accessory } from "../accessories";

// Bead positions along the necklace curve, worked out in advance: [x, y]
const beads: [number, number][] = [
  [74.4, 155.6],
  [80.8, 161.4],
  [87.2, 165.6],
  [93.6, 168.2],
  [106.4, 168.2],
  [112.8, 165.6],
  [119.2, 161.4],
  [125.6, 155.6],
];
const beadColours = ["#e8b86d", "#f9dbbd", "#ff8fa3"];

export const neckwear: Accessory[] = [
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
  {
    id: "scarf",
    name: "Scarf",
    category: "neckwear",
    art: (
      <g stroke={OUTLINE} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
        {/* hanging tail, behind the band */}
        <path d="M108 172 L128 168 L134 196 L112 198 Z" fill="#68c5db" />
        <path d="M111 186 L132 183" fill="none" stroke="#f9dbbd" strokeWidth={4} />
        {/* wrap around the neck */}
        <path d="M66 150 Q100 166 134 150 L136 164 Q100 180 64 164 Z" fill="#68c5db" />
        <path d="M82 158 L84 171" fill="none" stroke="#f9dbbd" strokeWidth={4} />
        <path d="M118 158 L116 171" fill="none" stroke="#f9dbbd" strokeWidth={4} />
      </g>
    ),
  },
  {
    id: "necklace",
    name: "Necklace",
    category: "neckwear",
    art: (
      <g stroke={OUTLINE} strokeLinejoin="round" strokeLinecap="round">
        <path d="M68 148 Q100 190 132 148" fill="none" strokeWidth={3} />
        {beads.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={5}
            fill={beadColours[i % beadColours.length]}
            strokeWidth={2.5}
          />
        ))}
        {/* pendant */}
        <circle cx={100} cy={173} r={8} fill="#d85ca8" strokeWidth={3.5} />
      </g>
    ),
  },
];