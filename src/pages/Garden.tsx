import { useCallback, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Button from "../components/Button/Button";
import GardenScene from "../worlds/garden/GardenScene";
import { makeDemoPlayers } from "../worlds/garden/demoPlayers";
import { resetReveal, startReveal } from "../worlds/garden/reveal";
import type { RevealState } from "../worlds/garden/reveal";
import { loadProfile } from "../lib/profile";
import { sampleQuestions } from "../lib/sampleQuestions";
import "./Garden.css";

const MAX_SEATS = 8;

type Phase = "idle" | "opening" | "revealed";

function Garden() {
  // DEMO CONTROLS: how many seats are filled, and which random brains the demo seats get
  const [count, setCount] = useState(3);
  const [shuffle, setShuffle] = useState(1);

  // Your real saved brain from the studio (read once when the page opens)
  const you = useMemo(() => loadProfile(), []);
  const players = useMemo(() => makeDemoPlayers(count, shuffle, you), [count, shuffle, you]);

  // ----- The basket reveal -----
  // "reveal" holds the moment of the tap. The 3D scene reads it every frame.
  const reveal = useRef<RevealState>({ startedAt: null });
  const [phase, setPhase] = useState<Phase>("idle");
  const [questionIndex, setQuestionIndex] = useState(() =>
    Math.floor(Math.random() * sampleQuestions.length)
  );
  const question = sampleQuestions[questionIndex % sampleQuestions.length];

  const openBasket = useCallback(() => {
    if (phase !== "idle") return;
    startReveal(reveal);
    setPhase("opening");
  }, [phase]);

  const finishedOpening = useCallback(() => setPhase("revealed"), []);

  function askAnother() {
    resetReveal(reveal);
    setQuestionIndex((i) => i + 1);
    setPhase("idle");
  }

  const revealProps = useMemo(
    () => ({
      reveal,
      question,
      canTap: phase === "idle",
      onTap: openBasket,
      onRevealed: finishedOpening,
    }),
    [question, phase, openBasket, finishedOpening]
  );

  const hostLabel =
    phase === "idle" ? "Open the basket" : phase === "opening" ? "Opening…" : "Ask another question";

  return (
    <div className="garden">
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 4.0, 11.5], fov: 40 }}>
        <GardenScene players={players} revealProps={revealProps} />
        <OrbitControls
          enablePan={false}
          target={[0, 1.6, 0]}
          minDistance={8}
          maxDistance={14}
          minPolarAngle={1.05}
          maxPolarAngle={1.45}
          minAzimuthAngle={-0.7}
          maxAzimuthAngle={0.7}
        />
      </Canvas>

      {/* Painted-paper finish: a soft vignette and a fine paper grain */}
      <div className="garden__vignette" />
      <div className="garden__paper" />

      <div className="garden__overlay">
        <Button to="/" variant="ghost">
          Back home
        </Button>
        <Button to="/studio" variant="ghost">
          Edit my brain
        </Button>
        <p className="garden__note">Garden Picnic: scene test. Drag to look around.</p>
      </div>

      {/* The readable question: appears once the napkin has opened */}
      {phase === "revealed" && (
        <div className="garden__question" role="status" aria-live="polite">
          <p className="garden__question-label">The basket asks…</p>
          <p className="garden__question-text">{question}</p>
        </div>
      )}

      <div className="garden__panel">
        <p className="garden__panel-title">Host controls (demo)</p>
        <button
          className="garden__shuffle"
          onClick={phase === "idle" ? openBasket : askAnother}
          disabled={phase === "opening"}
        >
          {hostLabel}
        </button>
        <p className="garden__panel-note">
          You can also tap the basket itself. In the real game only the host can.
        </p>

        <p className="garden__panel-title garden__panel-title--spaced">Seat preview (demo)</p>
        <div className="garden__stepper">
          <button
            onClick={() => setCount(count - 1)}
            disabled={count <= 1}
            aria-label="Fewer brains"
          >
            −
          </button>
          <span>
            {count} of {MAX_SEATS} seats
          </span>
          <button
            onClick={() => setCount(count + 1)}
            disabled={count >= MAX_SEATS}
            aria-label="More brains"
          >
            +
          </button>
        </div>
        <button className="garden__shuffle" onClick={() => setShuffle(shuffle + 1)}>
          Shuffle demo brains
        </button>
        <p className="garden__panel-note">
          Seat 1 is your saved brain from the studio. The others are random demos. Real players
          arrive with multiplayer.
        </p>
      </div>
    </div>
  );
}

export default Garden;