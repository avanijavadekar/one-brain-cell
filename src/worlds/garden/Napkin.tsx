import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import { cached } from "./painting";
import {
  makeFoldedNapkinTexture,
  makeGlowTexture,
  makeHintTexture,
  makeNapkinTexture,
} from "./napkinArt";
import {
  TIMES,
  easeInOut,
  easeOutBack,
  easeOutCubic,
  now,
  reduceMotion,
  secondsSinceTap,
  segment,
} from "./reveal";
import type { RevealRef } from "./reveal";

// ---- Where the napkin ends up, and how big it is. Edit these to adjust. ----
const REST_Y = 3.4; // how high it floats
const REST_Z = 0.5; // how far toward the camera
const START_Y = 0.85; // it starts just above the basket's rim
const START_Z = 0.1;
const OPEN_WIDTH = 3.0;
const OPEN_HEIGHT = (OPEN_WIDTH * 700) / 1024;
const FOLDED_SIZE = 0.65;

// Some paintings need the handwriting font to load first, so they arrive a moment late.
// This remembers them so each is only painted once.
const asyncCache = new Map<string, Promise<THREE.CanvasTexture>>();

function useAsyncTexture(key: string, make: () => Promise<THREE.CanvasTexture>) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    let promise = asyncCache.get(key);
    if (!promise) {
      promise = make();
      asyncCache.set(key, promise);
    }
    promise
      .then((t) => {
        if (!cancelled) setTexture(t);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return texture;
}

// ---------- The glowing halo and the "tap me" tag ----------
export function BasketGlow({
  reveal,
  text = "Tap the basket!",
}: {
  reveal: RevealRef;
  text?: string;
}) {
  const glow = cached("basket-glow", makeGlowTexture);
  const hintTexture = useAsyncTexture(`hint-${text}`, () => makeHintTexture(text));

  const glowMaterial = useRef<THREE.MeshBasicMaterial>(null);
  const hint = useRef<THREE.Group>(null);

  useFrame(() => {
    const t = secondsSinceTap(reveal);
    const s = now();

    if (glowMaterial.current) {
      glowMaterial.current.opacity =
        t === null ? (reduceMotion ? 0.7 : 0.6 + 0.3 * Math.sin(s * 2.4)) : 0.9 * (1 - segment(t, 0, 0.5));
    }
    if (hint.current) {
      hint.current.visible = t === null;
      hint.current.position.y = 1.6 + (reduceMotion ? 0 : Math.sin(s * 2) * 0.06);
    }
  });

  return (
    <>
      {/* The halo sits slightly behind the basket, so it glows around it */}
      <Billboard position={[0, 0.9, -0.3]} lockX lockZ>
        <mesh>
          <planeGeometry args={[3.8, 3.8]} />
          <meshBasicMaterial
            ref={glowMaterial}
            map={glow}
            transparent
            opacity={0}
            depthWrite={false}
            toneMapped={false}
          />
        </mesh>
      </Billboard>

      {hintTexture && (
        <Billboard position={[0, 1.6, 0.3]} lockX lockZ>
          <group ref={hint}>
            <mesh>
              <planeGeometry args={[1.7, (1.7 * 170) / 512]} />
              <meshBasicMaterial map={hintTexture} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          </group>
        </Billboard>
      )}
    </>
  );
}

// ---------- The napkin: floats out folded, flips open to show the question ----------
type NapkinProps = {
  reveal: RevealRef;
  question: string;
  onRevealed: () => void;
};

export function Napkin({ reveal, question, onRevealed }: NapkinProps) {
  const foldedTexture = cached("napkin-folded", makeFoldedNapkinTexture);
  const openTexture = useAsyncTexture(`napkin-${question}`, () => makeNapkinTexture(question));

  const mover = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const foldedMesh = useRef<THREE.Mesh>(null);
  const openMesh = useRef<THREE.Mesh>(null);
  const fired = useRef(false);

  useFrame(() => {
    const m = mover.current;
    const sp = spin.current;
    const folded = foldedMesh.current;
    const open = openMesh.current;
    if (!m || !sp || !folded) return;

    const t = secondsSinceTap(reveal);
    if (t === null) {
      m.visible = false; // nothing happening: the napkin is back in the basket
      fired.current = false;
      return;
    }

    const rise = segment(t, TIMES.riseStart, TIMES.riseEnd);
    if (rise <= 0) {
      m.visible = false;
      return;
    }
    m.visible = true;

    const unfold = segment(t, TIMES.unfoldStart, TIMES.unfoldEnd);
    const s = now();

    // Position: up out of the basket in a gentle arc, then bobbing softly at rest
    const bob = reduceMotion || t < TIMES.done ? 0 : Math.sin(s * 1.4) * 0.07;
    m.position.set(
      Math.sin(rise * Math.PI) * 0.45 * (1 - unfold),
      START_Y + (REST_Y - START_Y) * easeOutCubic(rise) + bob,
      START_Z + (REST_Z - START_Z) * easeInOut(rise)
    );

    // A little tumble while it rises, then a very slight sway at rest
    sp.rotation.z =
      Math.sin(rise * Math.PI * 2) * 0.4 * (1 - unfold) +
      (reduceMotion ? 0 : Math.sin(s * 0.9) * 0.02 * unfold);

    // The folded napkin grows to full size as it rises
    const grow = 0.5 + 0.5 * easeOutBack(segment(t, TIMES.riseStart, TIMES.riseStart + 0.5));

    if (unfold <= 0) {
      folded.visible = true;
      folded.scale.set(grow, grow, 1);
      if (open) open.visible = false;
    } else if (unfold < 0.5) {
      // squash the folded napkin flat, like a card turning edge-on
      const k = easeInOut(unfold * 2);
      folded.visible = true;
      folded.scale.set(grow * (1 - k * 0.93), grow * (1 + k * 0.25), 1);
      if (open) open.visible = false;
    } else {
      // ...and open the full napkin out of that edge
      const k = easeOutBack((unfold - 0.5) * 2);
      folded.visible = false;
      if (open) {
        open.visible = true;
        open.scale.set(Math.max(k, 0.04), 0.6 + 0.4 * k, 1);
      }
    }

    // Tell the page the napkin is open so the question panel can appear (once)
    if (t >= TIMES.done && !fired.current) {
      fired.current = true;
      onRevealed();
    }
  });

  return (
    <group ref={mover} visible={false}>
      <Billboard lockX lockZ>
        <group ref={spin}>
          <mesh ref={foldedMesh}>
            <planeGeometry args={[FOLDED_SIZE, FOLDED_SIZE]} />
            <meshBasicMaterial map={foldedTexture} transparent depthWrite={false} toneMapped={false} />
          </mesh>
          {openTexture && (
            <mesh ref={openMesh} visible={false}>
              <planeGeometry args={[OPEN_WIDTH, OPEN_HEIGHT]} />
              <meshBasicMaterial map={openTexture} transparent depthWrite={false} toneMapped={false} />
            </mesh>
          )}
        </group>
      </Billboard>
    </group>
  );
}