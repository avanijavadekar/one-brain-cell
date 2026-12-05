import Brain from "../components/Brain/Brain";
import Button from "../components/Button/Button";
import type { ExpressionName } from "../components/Brain/expressions";
import "./Landing.css";

// The little gang shown under the hero
const gang: { expression: ExpressionName; name: string }[] = [
  { expression: "confused", name: "Dave" },
  { expression: "excited", name: "Priya" },
  { expression: "sleepy", name: "Sam" },
  { expression: "laughing", name: "Mo" },
];

// A four-point sparkle star, drawn as SVG
function Sparkle({ className }: { className: string }) {
  return (
    <svg className={`sparkle ${className}`} viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M20 2 Q22 18 38 20 Q22 22 20 38 Q18 22 2 20 Q18 18 20 2 Z"
        fill="#e8b86d"
        stroke="#3a1f2b"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Landing() {
  return (
    <div className="landing">
      <header className="landing__header">
        <span className="landing__logo">
          <span className="landing__logo-small">one</span>
          <span className="landing__logo-big">Brain Cell</span>
        </span>
      </header>

      <main>
        <section className="hero">
          <div className="hero__text">
            <h1 className="hero__title">
              Do you and your friends share one brain cell?
            </h1>
            <p className="hero__subtitle">
              A chaotic little party game where you answer questions, match each
              other's thinking, and find out whether you're sharing one brain
              cell or collectively losing it.
            </p>
            <p className="hero__note">(probably the second one)</p>

            <div className="hero__buttons">
              <Button to="/create">Create room</Button>
              <Button to="/join" variant="secondary">
                Join room
              </Button>
              <Button to="/studio" variant="ghost">
                Customise your brain
              </Button>
            </div>
          </div>

          <div className="hero__stage">
            <Sparkle className="sparkle--one" />
            <Sparkle className="sparkle--two" />
            <Sparkle className="sparkle--three" />
            <Brain expression="happy" size={280} />
          </div>
        </section>

        <section className="gang">
          <h2 className="gang__title">Your friends, probably</h2>
          <div className="gang__row">
            {gang.map((member) => (
              <div className="gang__member" key={member.name}>
                <Brain expression={member.expression} size={110} />
                <span className="gang__name">{member.name}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default Landing;