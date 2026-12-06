import { useEffect, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { cached, makeSurfaceTexture, makeWickerTexture } from "./painting";
import { TIMES, easeOutBack, now, reduceMotion, secondsSinceTap, segment } from "./reveal";
import type { RevealRef } from "./reveal";

const LID_RADIUS = 0.78;

type BasketProps = {
  reveal: RevealRef;
  canTap: boolean; // true while the basket is waiting to be tapped
  onTap: () => void;
};

export function Basket({ reveal, canTap, onTap }: BasketProps) {
  const wicker = cached("wicker", makeWickerTexture);
  const lidPaint = cached("lid", () =>
    makeSurfaceTexture("#d9a05e", ["#c98a4b", "#e8b86d", "#e6b777"], 6)
  );

  const shake = useRef<THREE.Group>(null);
  const hinge = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  // Show a pointing hand when the mouse is over a basket that can be tapped
  useEffect(() => {
    document.body.style.cursor = hovered && canTap ? "pointer" : "auto";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, canTap]);

  useFrame(() => {
    if (!shake.current || !hinge.current) return;
    const t = secondsSinceTap(reveal);

    let tiltZ = 0;
    let tiltX = 0;
    let squash = 0;
    let lid = 0;

    if (t === null) {
      // waiting to be tapped: a very slight, inviting pulse
      if (canTap && !reduceMotion) squash = Math.sin(now() * 2.4) * 0.012;
    } else {
      // the wiggle: quick shakes that die away
      const calm = 1 - segment(t, 0, TIMES.wiggleEnd);
      tiltZ = Math.sin(t * 38) * 0.07 * calm;
      tiltX = Math.sin(t * 31 + 1) * 0.03 * calm;
      squash = Math.abs(Math.sin(t * 19)) * 0.04 * calm;
      // then the lid swings open, with a tiny overshoot
      lid = easeOutBack(segment(t, TIMES.lidStart, TIMES.lidEnd)) * 1.9;
    }

    shake.current.rotation.set(tiltX, 0, tiltZ);
    shake.current.scale.set(1 + squash, 1 - squash, 1 + squash);
    hinge.current.rotation.x = -lid; // negative lifts the FRONT of the lid up
  });

  return (
    <group
      position={[0, 0.06, 0]}
      onClick={(event) => {
        if (!canTap) return;
        event.stopPropagation();
        onTap();
      }}
      onPointerOver={(event) => {
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* everything inside this group shakes together, around the basket's base */}
      <group ref={shake}>
        {/* body, covered in woven wicker */}
        <mesh position={[0, 0.3, 0]}>
          <cylinderGeometry args={[0.8, 0.65, 0.6, 28]} />
          <meshLambertMaterial map={wicker} />
        </mesh>

        {/* rim */}
        <mesh position={[0, 0.6, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.8, 0.05, 10, 36]} />
          <meshLambertMaterial color="#b87a40" />
        </mesh>

        {/* lid: it hinges on the BACK edge, so the group sits there */}
        <group ref={hinge} position={[0, 0.66, -LID_RADIUS]}>
          <group position={[0, 0, LID_RADIUS]}>
            <mesh>
              <cylinderGeometry args={[LID_RADIUS, LID_RADIUS, 0.08, 28]} />
              <meshLambertMaterial map={lidPaint} />
            </mesh>
            {/* knob */}
            <mesh position={[0, 0.1, 0]}>
              <sphereGeometry args={[0.09, 14, 12]} />
              <meshLambertMaterial color="#e8b86d" />
            </mesh>
          </group>
        </group>

        {/* invisible, slightly bigger shape: makes the basket easier to tap */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[1.0, 1.0, 1.1, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}