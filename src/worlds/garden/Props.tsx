import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import {
  cached,
  makeBushTexture,
  makeCanopyTexture,
  makeFlowerTexture,
  makeMushroomTexture,
  makeRandom,
  makeShadowTexture,
  makeStarTexture,
  makeStrawberryTexture,
  makeTrunkTexture,
} from "./painting";

type Position = [number, number, number];

// Respect "reduce motion" settings: no swaying if the player asked for calm
const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- The basic building block: a painted picture standing upright ----------
type SpriteProps = {
  texture: THREE.Texture;
  position: Position; // where its BASE sits
  width: number;
  height: number;
  tint?: string; // multiplies the colours (used to make distant trees hazy)
  opacity?: number;
  sway?: number; // how much it rocks side to side (0 = still)
  phase?: number; // so things don't all sway in step
};

export function PaintedSprite({
  texture,
  position,
  width,
  height,
  tint = "#ffffff",
  opacity = 1,
  sway = 0,
  phase = 0,
}: SpriteProps) {
  const ref = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!sway || reduceMotion || !ref.current) return;
    ref.current.rotation.z = Math.sin(clock.elapsedTime * 1.1 + phase) * sway;
  });

  return (
    <Billboard position={position} lockX lockZ>
      <group ref={ref}>
        <mesh position={[0, height / 2, 0]}>
          <planeGeometry args={[width, height]} />
          <meshBasicMaterial
            map={texture}
            color={tint}
            transparent
            opacity={opacity}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Billboard>
  );
}

// ---------- A soft painted shadow lying on the ground ----------
export function Shadow({ position, size }: { position: [number, number]; size: number }) {
  const texture = cached("shadow", makeShadowTexture);
  return (
    <mesh position={[position[0], 0.015, position[1]]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-1}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

// ---------- Bushes with blossom ----------
const bushVariants = [
  { key: "bush-pink", seed: 1, flowers: ["#f29bb3", "#f7b8c8", "#ffd3dc"] },
  { key: "bush-lilac", seed: 2, flowers: ["#b8a2dc", "#cfc0ea", "#e2d8f3"] },
  { key: "bush-mixed", seed: 3, flowers: ["#f29bb3", "#f9dbbd", "#cfc0ea"] },
];

export function Bush({
  position,
  size = 1,
  variant = 0,
  phase = 0,
}: {
  position: Position;
  size?: number;
  variant?: number;
  phase?: number;
}) {
  const v = bushVariants[variant % bushVariants.length];
  const texture = cached(v.key, () => makeBushTexture(v.seed, v.flowers));
  const width = 3.4 * size;
  return (
    <>
      <Shadow position={[position[0], position[2]]} size={width * 0.9} />
      <PaintedSprite
        texture={texture}
        position={position}
        width={width}
        height={width * (640 / 768)}
        sway={0.012}
        phase={phase}
      />
    </>
  );
}

// ---------- Wildflowers ----------
export function Flower({
  position,
  colour = "#f29bb3",
  phase = 0,
}: {
  position: Position;
  colour?: string;
  phase?: number;
}) {
  const texture = cached(`flower-${colour}`, () => makeFlowerTexture(colour));
  return (
    <PaintedSprite texture={texture} position={position} width={0.7} height={1.05} sway={0.08} phase={phase} />
  );
}

// ---------- Mushrooms and strawberries ----------
export function Mushroom({ position, size = 1 }: { position: Position; size?: number }) {
  const texture = cached("mushroom", makeMushroomTexture);
  return <PaintedSprite texture={texture} position={position} width={0.6 * size} height={0.6 * size} />;
}

export function Strawberry({ position }: { position: Position }) {
  const texture = cached("strawberry", makeStrawberryTexture);
  return <PaintedSprite texture={texture} position={position} width={0.34} height={0.34} />;
}

// ---------- A big tree: trunk plus a leafy canopy ----------
export function Tree({ position, scale = 1 }: { position: Position; scale?: number }) {
  const trunk = cached("trunk", makeTrunkTexture);
  const canopy = cached("canopy-1", () => makeCanopyTexture(5));
  const [x, y, z] = position;
  return (
    <>
      <Shadow position={[x, z]} size={4 * scale} />
      <PaintedSprite texture={trunk} position={[x, y, z]} width={1.6 * scale} height={4.8 * scale} />
      <PaintedSprite
        texture={canopy}
        position={[x, y + 3.2 * scale, z - 0.2]}
        width={9 * scale}
        height={9 * scale}
        sway={0.004}
      />
    </>
  );
}

// ---------- Distant trees fading into the haze ----------
const farTrees: { x: number; z: number; size: number; tint: string }[] = [
  { x: -15, z: -13, size: 9, tint: "#b6d3cc" },
  { x: -9, z: -15, size: 10, tint: "#c0d9c4" },
  { x: -3, z: -14, size: 9, tint: "#a9c9c8" },
  { x: 3, z: -15, size: 10, tint: "#b8d4c6" },
  { x: 9, z: -14, size: 9, tint: "#aecfc9" },
  { x: 15, z: -13, size: 10, tint: "#bcd8c8" },
];

export function FarTrees() {
  const canopy = cached("canopy-2", () => makeCanopyTexture(9));
  return (
    <>
      {farTrees.map((t, i) => (
        <PaintedSprite
          key={i}
          texture={canopy}
          position={[t.x, -1.2, t.z]}
          width={t.size}
          height={t.size}
          tint={t.tint}
          opacity={0.85}
        />
      ))}
    </>
  );
}

// ---------- Tiny golden stars drifting through the air ----------
export function Sparkles() {
  const group = useRef<THREE.Group>(null);
  const texture = cached("star", makeStarTexture);

  const stars = useMemo(
    () =>
      Array.from({ length: 16 }, (_, i) => {
        const r = makeRandom(100 + i);
        return {
          x: (r() - 0.5) * 11,
          y: 0.9 + r() * 3.4,
          z: (r() - 0.5) * 9,
          size: 0.2 + r() * 0.22,
          phase: r() * Math.PI * 2,
        };
      }),
    []
  );

  useFrame(({ clock }) => {
    if (reduceMotion || !group.current) return;
    const t = clock.elapsedTime;
    group.current.children.forEach((child, i) => {
      const s = stars[i];
      child.position.y = s.y + Math.sin(t * 0.5 + s.phase) * 0.25;
      child.position.x = s.x + Math.sin(t * 0.3 + s.phase) * 0.2;
    });
  });

  return (
    <group ref={group}>
      {stars.map((s, i) => (
        <sprite key={i} position={[s.x, s.y, s.z]} scale={[s.size, s.size, 1]}>
          <spriteMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
        </sprite>
      ))}
    </group>
  );
}