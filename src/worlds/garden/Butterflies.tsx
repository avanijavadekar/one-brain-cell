import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cached, makeRandom } from "./painting";
import { makeWingTexture } from "./extras";

// Respect "reduce motion" settings: butterflies hold still
const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const WING = 0.16; // size of one wing, in world units

const palettes = [
  { key: "pink", base: "#f29bb3", accent: "#fff4e0" },
  { key: "lilac", base: "#b8a2dc", accent: "#fff4e0" },
  { key: "honey", base: "#f0c470", accent: "#fff0d0" },
  { key: "sky", base: "#8ccbe0", accent: "#ffffff" },
  { key: "cream", base: "#fbe8c8", accent: "#e8a0b4" },
];

function Butterfly({ index }: { index: number }) {
  const group = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);

  // This butterfly's own flight path (the same every time the page loads)
  const path = useMemo(() => {
    const r = makeRandom(200 + index * 7);
    return {
      cx: (r() - 0.5) * 8, // centre of its loop
      cz: (r() - 0.5) * 7,
      rx: 2 + r() * 3, // how wide it wanders
      rz: 1.5 + r() * 2.5,
      height: 1.0 + r() * 1.8,
      speed: 0.25 + r() * 0.2,
      phase: r() * Math.PI * 2,
      flap: 12 + r() * 5, // wing-beat speed
    };
  }, [index]);

  const palette = palettes[index % palettes.length];
  const texture = cached(`wing-${palette.key}`, () => makeWingTexture(palette.base, palette.accent));

  useFrame(({ clock }) => {
    if (!group.current || !left.current || !right.current) return;
    const t = reduceMotion ? 0 : clock.elapsedTime;

    // Position: two slow waves of different speeds make a looping path
    const a = path.speed * t + path.phase;
    const b = a * 0.73 + 1.3;
    group.current.position.set(
      path.cx + path.rx * Math.sin(a),
      path.height + 0.3 * Math.sin(a * 1.9 + path.phase),
      path.cz + path.rz * Math.sin(b)
    );

    // Face the direction it is flying in
    const dx = path.rx * Math.cos(a) * path.speed;
    const dz = path.rz * Math.cos(b) * path.speed * 0.73;
    group.current.rotation.y = Math.atan2(dx, dz);

    // Flap: the wings swing up and down together
    const flap = reduceMotion ? 0.7 : 0.25 + (0.5 + 0.5 * Math.sin(t * path.flap + path.phase)) * 0.95;
    right.current.rotation.z = flap;
    left.current.rotation.z = -flap;
  });

  return (
    <group ref={group}>
      {/* body */}
      <mesh scale={[0.02, 0.02, 0.09]}>
        <sphereGeometry args={[1, 10, 8]} />
        <meshBasicMaterial color="#5b3a4a" toneMapped={false} />
      </mesh>

      {/* right wing */}
      <group ref={right}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[WING / 2, 0, 0]}>
          <planeGeometry args={[WING, WING]} />
          <meshBasicMaterial
            map={texture}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* left wing: the same picture, mirrored */}
      <group ref={left}>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[-WING / 2, 0, 0]} scale={[-1, 1, 1]}>
          <planeGeometry args={[WING, WING]} />
          <meshBasicMaterial
            map={texture}
            transparent
            side={THREE.DoubleSide}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

function Butterflies({ count = 7 }: { count?: number }) {
  return (
    <>
      {Array.from({ length: count }, (_, i) => (
        <Butterfly key={i} index={i} />
      ))}
    </>
  );
}

export default Butterflies;