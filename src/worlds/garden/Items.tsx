import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import { cached } from "./painting";
import { makeJugTexture, makeLanternTexture, makeSteamTexture, makeTeapotTexture } from "./itemArt";
import { PaintedSprite, Shadow } from "./Props";

type Position = [number, number, number];

// Respect "reduce motion" settings: everything holds still
const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Lantern hanging from a branch ----------
// "position" is where the cord is tied on (the TOP of the picture).
const LANTERN_WIDTH = 0.8;
const LANTERN_HEIGHT = 2.0;

export function HangingLantern({ position, phase = 0 }: { position: Position; phase?: number }) {
  const texture = cached("lantern", makeLanternTexture);
  const swing = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reduceMotion || !swing.current) return;
       swing.current.rotation.z = Math.sin(clock.elapsedTime * 0.8 + phase) * 0.04;
  });

  return (
    <Billboard position={position} lockX lockZ>
      {/* this group rotates around its own centre, which is the top of the lantern */}
      <group ref={swing}>
        <mesh position={[0, -LANTERN_HEIGHT / 2, 0]}>
          <planeGeometry args={[LANTERN_WIDTH, LANTERN_HEIGHT]} />
          <meshBasicMaterial map={texture} transparent depthWrite={false} toneMapped={false} />
        </mesh>
      </group>
    </Billboard>
  );
}

// ---------- A wisp of steam that rises and fades ----------
function Steam({ position, phase = 0 }: { position: Position; phase?: number }) {
  const texture = cached("steam", makeSteamTexture);
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.MeshBasicMaterial>(null);

  useFrame(({ clock }) => {
    if (!group.current || !material.current) return;
    // t goes from 0 to 1 and starts over, once every few seconds
    const t = reduceMotion ? 0.4 : (clock.elapsedTime * 0.18 + phase) % 1;
    group.current.position.y = t * 0.45;
    group.current.position.x = Math.sin(t * 6 + phase * 5) * 0.03;
    material.current.opacity = Math.sin(t * Math.PI) * 0.75;
  });

  return (
    <Billboard position={position} lockX lockZ>
      <group ref={group}>
        <mesh position={[0, 0.25, 0]}>
          <planeGeometry args={[0.22, 0.44]} />
          <meshBasicMaterial
            ref={material}
            map={texture}
            transparent
            opacity={0.5}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </group>
    </Billboard>
  );
}

// ---------- Teapot, with steam from the spout ----------
export function Teapot({ position }: { position: Position }) {
  const texture = cached("teapot", makeTeapotTexture);
  const [x, y, z] = position;
  return (
    <>
      <Shadow position={[x, z]} size={1.0} />
      <PaintedSprite texture={texture} position={[x, y - 0.04, z]} width={0.9} height={0.9} />
      <Steam position={[x + 0.36, y + 0.38, z + 0.02]} />
    </>
  );
}

// ---------- Lemonade jug ----------
export function LemonadeJug({ position }: { position: Position }) {
  const texture = cached("jug", makeJugTexture);
  const [x, y, z] = position;
  return (
    <>
      <Shadow position={[x, z]} size={0.8} />
      <PaintedSprite texture={texture} position={[x, y - 0.05, z]} width={0.7} height={0.875} />
    </>
  );
}