import { cached, makeSurfaceTexture, makeWickerTexture } from "./painting";

export function Basket() {
  const wicker = cached("wicker", makeWickerTexture);
  const lidPaint = cached("lid", () =>
    makeSurfaceTexture("#d9a05e", ["#c98a4b", "#e8b86d", "#e6b777"], 6)
  );

  return (
    <group position={[0, 0.06, 0]}>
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

      {/* lid (its own group, so we can open it later) */}
      <group position={[0, 0.66, 0]}>
        <mesh>
          <cylinderGeometry args={[0.78, 0.78, 0.08, 28]} />
          <meshLambertMaterial map={lidPaint} />
        </mesh>
        {/* knob */}
        <mesh position={[0, 0.1, 0]}>
          <sphereGeometry args={[0.09, 14, 12]} />
          <meshLambertMaterial color="#e8b86d" />
        </mesh>
      </group>
    </group>
  );
}