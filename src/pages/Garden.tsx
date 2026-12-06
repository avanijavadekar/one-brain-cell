import { useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Button from "../components/Button/Button";
import GardenScene from "../worlds/garden/GardenScene";
import { makeDemoPlayers } from "../worlds/garden/demoPlayers";
import { loadProfile } from "../lib/profile";
import "./Garden.css";

const MAX_SEATS = 8;

function Garden() {
  // DEMO CONTROLS: how many seats are filled, and which random brains the demo seats get
  const [count, setCount] = useState(3);
  const [shuffle, setShuffle] = useState(1);

  // Your real saved brain from the studio (read once when the page opens)
  const you = useMemo(() => loadProfile(), []);
  const players = useMemo(() => makeDemoPlayers(count, shuffle, you), [count, shuffle, you]);

  return (
    <div className="garden">
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 4.0, 11.5], fov: 40 }}>
        <GardenScene players={players} />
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

      <div className="garden__panel">
        <p className="garden__panel-title">Seat preview (demo)</p>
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