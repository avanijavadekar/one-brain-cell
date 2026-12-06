import { Basket } from "./Basket";
import Butterflies from "./Butterflies";
import Sky from "./Sky";
import { Tree } from "./Trees";
import type { CanopyKind } from "./extras";
import { HangingLantern, LemonadeJug, Teapot } from "./Items";
import { StrawberryBasket, Teacup } from "./TableItems";
import {
  Bush,
  FarTrees,
  Flower,
  Mushroom,
  Shadow,
  Sparkles,
  Strawberry,
} from "./Props";
import { cached, makeBlanketTexture, makeGroundTexture, makeSurfaceTexture } from "./painting";
import { seatPositions } from "./config";
import Seats from "./Seats";
import type { SeatedPlayer } from "./Seats";
import { BasketGlow, Napkin } from "./Napkin";
import type { RevealProps } from "./reveal";

type Position = [number, number, number];

// A spot on the blanket, given as an angle (in degrees) and a distance from the centre.
// 0 degrees is to the right, 90 is toward the camera, 180 is to the left, 270 is away.
// The 8 cushions sit at 0, 45, 90, 135 and so on, so angles like 22.5 and 67.5
// are the gaps between them.
function onBlanket(degrees: number, distance: number): Position {
  const a = (degrees * Math.PI) / 180;
  return [Math.cos(a) * distance, 0.03, Math.sin(a) * distance];
}

// Where things go. Edit these lists to rearrange the garden.
// Positions are [x, height, z]. Negative z is further from the camera.

// Trees: scale makes them bigger or smaller; kind is leaf, blossom or apple;
// seed makes two trees of the same kind look different.
const trees: { position: Position; scale: number; kind: CanopyKind; seed: number }[] = [
  { position: [-7.5, 0, -4.5], scale: 1.15, kind: "blossom", seed: 12 },
  { position: [-3.6, 0, -8.0], scale: 0.95, kind: "leaf", seed: 5 },
  { position: [1.6, 0, -8.6], scale: 1.1, kind: "apple", seed: 15 },
  { position: [6.0, 0, -6.8], scale: 1.0, kind: "blossom", seed: 13 },
  { position: [8.6, 0, -1.8], scale: 1.2, kind: "leaf", seed: 8 },
  { position: [-9.2, 0, 1.2], scale: 1.1, kind: "apple", seed: 16 },
];

// Small bushes (size 0.5 to 0.8): pink, lilac and mixed blossom
const bushes: { position: Position; size: number; variant: number }[] = [
  { position: [-5.0, 0, -2.4], size: 0.7, variant: 0 },
  { position: [-4.6, 0, 4.0], size: 0.6, variant: 1 },
  { position: [4.6, 0, -3.0], size: 0.7, variant: 2 },
  { position: [4.8, 0, 3.8], size: 0.6, variant: 0 },
  { position: [-2.0, 0, -5.4], size: 0.65, variant: 1 },
  { position: [3.0, 0, -5.6], size: 0.7, variant: 2 },
];

const flowers: { position: Position; colour: string }[] = [
  { position: [-4.6, 0, -2.2], colour: "#f29bb3" },
  { position: [-3.4, 0, -3.4], colour: "#b8a2dc" },
  { position: [2.2, 0, -5.0], colour: "#f29bb3" },
  { position: [3.4, 0, -4.2], colour: "#f9dbbd" },
  { position: [5.0, 0, -0.8], colour: "#b8a2dc" },
  { position: [4.8, 0, 2.8], colour: "#f29bb3" },
  { position: [-5.2, 0, 1.6], colour: "#f9dbbd" },
  { position: [-4.2, 0, 4.6], colour: "#f29bb3" },
  { position: [1.6, 0, 5.4], colour: "#b8a2dc" },
  { position: [-1.8, 0, -5.4], colour: "#f9dbbd" },
  { position: [5.6, 0, 1.2], colour: "#f29bb3" },
  { position: [-5.8, 0, -1.0], colour: "#b8a2dc" },
];

const mushrooms: { position: Position; size: number }[] = [
  { position: [-3.4, 0, -4.2], size: 1.2 },
  { position: [-2.9, 0, -3.8], size: 0.8 },
  { position: [3.6, 0, 4.2], size: 1.0 },
  { position: [5.0, 0, -2.6], size: 0.9 },
];

// NEW: loose strawberries in the gaps between cushions (front pair and back pair)
const looseStrawberries: Position[] = [
  onBlanket(67.5, 3.0),
  onBlanket(112.5, 3.0),
  onBlanket(247.5, 3.0),
  onBlanket(292.5, 3.0),
];

// Things on the blanket, in the gaps between the cushions.
// (If you move these, keep them away from the basket in the middle.)
const teapotSpot: Position = [-1.34, 0.03, -0.55];
const jugSpot: Position = [1.34, 0.03, -0.55];

// NEW: the two strawberry baskets, mirrored left and right at the front.
// To use just ONE basket, delete the second line.
const strawberryBasketSpots: Position[] = [onBlanket(157.5, 3.0), onBlanket(22.5, 3.0)];

// NEW: two cups and saucers in front of the basket, mirrored
const teacupSpots: Position[] = [
  [-0.62, 0.03, 1.35],
  [0.62, 0.03, 1.35],
];

// Where each lantern's cord is tied on (the TOP of the lantern).
// They hang about 2 units below this height. NEW: the second one mirrors the first.
const lanternSpots: Position[] = [
  [-6.4, 4.0, -3.4],
  [6.4, 4.0, -3.4],
];

function GardenScene({
  players = [],
  revealProps,
}: {
  players?: SeatedPlayer[];
  revealProps: RevealProps;
}) {
  const ground = cached("ground", makeGroundTexture);
  const blanket = cached("blanket", makeBlanketTexture);
  const cushionPaint = cached("cushion", () =>
    makeSurfaceTexture("#ffa5ab", ["#ff8fa3", "#ffc1c4", "#f7b8c8"], 5)
  );

  return (
    <>
      {/* ---------- Sky: a warm colour as a safety net, with the painted sky in front ---------- */}
      <color attach="background" args={["#f1dfc8"]} />
      <Sky />

      {/* ---------- Soft, even light (no hard shadows) ---------- */}
      <ambientLight intensity={1.1} color="#fff1e0" />
      <hemisphereLight args={["#fff6e8", "#b7cf95", 0.7]} />
      <directionalLight position={[5, 8, 6]} intensity={1.0} color="#ffe2b8" />

      {/* ---------- Distant trees in the haze ---------- */}
      <FarTrees />

      {/* ---------- The meadow: its edge dissolves into mist ---------- */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={-3}>
        <circleGeometry args={[16, 64]} />
        <meshBasicMaterial map={ground} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* ---------- The gingham picnic blanket ---------- */}
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={-2}>
        <circleGeometry args={[3.6, 64]} />
        <meshBasicMaterial map={blanket} transparent depthWrite={false} toneMapped={false} />
      </mesh>

      {/* ---------- 8 seat cushions (the brains will sit on these) ---------- */}
      {seatPositions.map(([x, , z], i) => (
        <group key={i}>
          <Shadow position={[x, z]} size={1.5} />
          <mesh position={[x, 0.14, z]} scale={[0.5, 0.2, 0.5]}>
            <sphereGeometry args={[1, 24, 16]} />
            <meshLambertMaterial map={cushionPaint} />
          </mesh>
        </group>
      ))}

      {/* ---------- The basket in the middle ---------- */}
      <Shadow position={[0, 0]} size={2.6} />
            <Basket reveal={revealProps.reveal} canTap={revealProps.canTap} onTap={revealProps.onTap} />
      <BasketGlow reveal={revealProps.reveal} />
      <Napkin
        reveal={revealProps.reveal}
        question={revealProps.question}
        onRevealed={revealProps.onRevealed}
      />

      {/* ---------- On the blanket ---------- */}
      <Teapot position={teapotSpot} />
      <LemonadeJug position={jugSpot} />
      {teacupSpots.map((p, i) => (
        <Teacup key={`cup-${i}`} position={p} />
      ))}
      {strawberryBasketSpots.map((p, i) => (
        <StrawberryBasket key={`sbasket-${i}`} position={p} />
      ))}

      {/* ---------- Trees ---------- */}
      {trees.map((t, i) => (
        <Tree key={`tree-${i}`} position={t.position} scale={t.scale} kind={t.kind} seed={t.seed} />
      ))}

      {/* ---------- Hanging lanterns (NEW: a matching pair) ---------- */}
      {lanternSpots.map((p, i) => (
        <HangingLantern key={`lantern-${i}`} position={p} phase={i * 2.2} />
      ))}

      {/* ---------- Small bushes, flowers, mushrooms, loose strawberries ---------- */}
      {bushes.map((b, i) => (
        <Bush key={`bush-${i}`} position={b.position} size={b.size} variant={b.variant} phase={i * 1.3} />
      ))}
      {flowers.map((f, i) => (
        <Flower key={`flower-${i}`} position={f.position} colour={f.colour} phase={i * 1.7} />
      ))}
      {mushrooms.map((m, i) => (
        <Mushroom key={`mushroom-${i}`} position={m.position} size={m.size} />
      ))}
      {looseStrawberries.map((s, i) => (
        <Strawberry key={`berry-${i}`} position={s} />
      ))}

            {/* ---------- The brains ---------- */}
      <Seats players={players} />

      {/* ---------- Things in the air ---------- */}
      <Sparkles />
      <Butterflies count={7} />
    </>
  );
}

export default GardenScene;