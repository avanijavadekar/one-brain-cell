import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import type { ExpressionName } from "../../components/Brain/expressions";
import type { BrainLook } from "../../components/Brain/accessories";
import { seatPositions } from "./config";
import { BRAIN_PICTURE, useBrainTexture, useNameTagTexture } from "./brainTextures";

// Who sits where. Today this comes from the demo panel; later, from multiplayer.
export type SeatedPlayer = {
  seat: number; // 0 to 7: which cushion
  name: string;
  expression: ExpressionName;
  look: BrainLook;
};

// Respect "reduce motion" settings: no breathing, no pop-in
const reduceMotion =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---- Sizes (in world units). Change BRAIN_WIDTH to make every brain bigger or smaller. ----
const BRAIN_WIDTH = 1.4;
const BRAIN_HEIGHT = (BRAIN_WIDTH * BRAIN_PICTURE.height) / BRAIN_PICTURE.width;
const CUSHION_TOP = 0.3; // how high the top of a cushion is

// The brain's feet are 214 down in its own drawing. Work out how far above the
// picture's bottom edge that is, so we can sit the feet exactly on the cushion.
const FEET_ABOVE_BOTTOM =
  ((BRAIN_PICTURE.y + BRAIN_PICTURE.height - 214) / BRAIN_PICTURE.height) * BRAIN_HEIGHT;
const BRAIN_BASE = CUSHION_TOP - FEET_ABOVE_BOTTOM;

const TAG_WIDTH = 1.12;
const TAG_HEIGHT = 0.28;

function SeatedBrain({ player }: { player: SeatedPlayer }) {
  const [x, , z] = seatPositions[player.seat];
  const brainPicture = useBrainTexture(player.expression, player.look);
  const tagPicture = useNameTagTexture(player.name);

  const body = useRef<THREE.Group>(null);
  const appearedAt = useRef<number | null>(null);

  useFrame(({ clock }) => {
    if (!body.current || !brainPicture) return;
    const t = clock.elapsedTime;
    if (appearedAt.current === null) appearedAt.current = t;

    // pop in: grows from nothing with a tiny overshoot
    const k = reduceMotion ? 1 : Math.min((t - appearedAt.current) / 0.45, 1);
    const pop = 1 + 2.70158 * Math.pow(k - 1, 3) + 1.70158 * Math.pow(k - 1, 2);

    // gentle breathing and sway, out of step between seats
    const breathe = reduceMotion ? 0 : Math.sin(t * 1.6 + player.seat * 1.3);
    body.current.scale.set(pop * (1 - breathe * 0.012), pop * (1 + breathe * 0.022), 1);
    body.current.rotation.z = reduceMotion ? 0 : Math.sin(t * 0.9 + player.seat) * 0.015;
  });

  return (
    <>
      {brainPicture && (
        <Billboard position={[x, BRAIN_BASE, z]} lockX lockZ>
          {/* this group scales around the feet, so the brain grows upward */}
          <group ref={body}>
            <mesh position={[0, BRAIN_HEIGHT / 2, 0]}>
              <planeGeometry args={[BRAIN_WIDTH, BRAIN_HEIGHT]} />
              <meshBasicMaterial
                map={brainPicture}
                transparent
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          </group>
        </Billboard>
      )}

      {tagPicture && (
        <Billboard position={[x, 0, z + 0.55]} lockX lockZ>
          <mesh position={[0, TAG_HEIGHT / 2, 0]}>
            <planeGeometry args={[TAG_WIDTH, TAG_HEIGHT]} />
            <meshBasicMaterial
              map={tagPicture}
              transparent
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
        </Billboard>
      )}
    </>
  );
}

function Seats({ players }: { players: SeatedPlayer[] }) {
  return (
    <>
      {players.map((player) => (
        <SeatedBrain key={player.seat} player={player} />
      ))}
    </>
  );
}

export default Seats;