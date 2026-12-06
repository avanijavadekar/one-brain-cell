import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Button from "../components/Button/Button";
import GardenScene from "../worlds/garden/GardenScene";
import "./Garden.css";

function Garden() {
  return (
    <div className="garden">
      <Canvas flat dpr={[1, 2]} camera={{ position: [0, 4.0, 11.5], fov: 40 }}>
        <GardenScene />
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
        <p className="garden__note">Garden Picnic: scene test. Drag to look around.</p>
      </div>
    </div>
  );
}

export default Garden;