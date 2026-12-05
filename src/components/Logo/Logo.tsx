import "./Logo.css";

const OUTLINE = "#3a1f2b";
const BODY = "#f7a8b8";
const FOLD = "#e27c98";
const BLUSH = "#ff8fa3";

// Each bump of the round brain: [centre x, centre y, radius]
const bumps: [number, number, number][] = [
  [50, 50, 30],
  [80, 50, 16],
  [71.2, 71.2, 16],
  [50, 80, 16],
  [28.8, 71.2, 16],
  [20, 50, 16],
  [28.8, 28.8, 16],
  [50, 20, 16],
  [71.2, 28.8, 16],
];

type LogoProps = {
  size?: "small" | "large"; // small for headers, large for the hero
};

function Logo({ size = "small" }: LogoProps) {
  return (
    <div className={`logo logo--${size}`} role="img" aria-label="One Brain Cell">
      {/* The brain that acts as the letter "O" */}
      <svg className="logo__mark" viewBox="0 0 100 100" aria-hidden="true">
        {/* Body, step 1: outlined circles */}
        {bumps.map(([cx, cy, r], i) => (
          <circle key={`o-${i}`} cx={cx} cy={cy} r={r} fill={BODY} stroke={OUTLINE} strokeWidth={7} />
        ))}
        {/* Body, step 2: fill-only circles hide the lines between bumps */}
        {bumps.map(([cx, cy, r], i) => (
          <circle key={`f-${i}`} cx={cx} cy={cy} r={r} fill={BODY} />
        ))}

        {/* Brain folds */}
        <g fill="none" stroke={FOLD} strokeWidth={3.5} strokeLinecap="round">
          <path d="M50 21 Q43 31 50 39" />
          <path d="M28 33 Q35 33 37 39" />
          <path d="M72 33 Q65 33 63 39" />
        </g>

        {/* Blush */}
        <ellipse cx={30} cy={62} rx={7} ry={4.5} fill={BLUSH} opacity={0.6} />
        <ellipse cx={70} cy={62} rx={7} ry={4.5} fill={BLUSH} opacity={0.6} />

        {/* Open left eye */}
        <ellipse cx={38} cy={50} rx={5.5} ry={7} fill={OUTLINE} />
        <circle cx={40} cy={47} r={2} fill="#ffffff" />

        {/* The wink: a happy closed right eye */}
        <path
          d="M56 52 Q63 43 70 52"
          fill="none"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Cheeky smile */}
        <path
          d="M41 63 Q50 74 60 62"
          fill="none"
          stroke={OUTLINE}
          strokeWidth={4}
          strokeLinecap="round"
        />

        {/* Sparkle by the wink */}
        <path
          className="logo__sparkle"
          d="M90 3 Q91.5 8.5 97 10 Q91.5 11.5 90 17 Q88.5 11.5 83 10 Q88.5 8.5 90 3 Z"
          fill="#e8b86d"
          stroke={OUTLINE}
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      </svg>

      {/* The rest of the name. The brain stands in for the "O". */}
      <span className="logo__text">ne Brain Cell</span>
    </div>
  );
}

export default Logo;