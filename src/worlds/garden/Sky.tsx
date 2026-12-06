import { cached } from "./painting";
import { makeSkyTexture2 } from "./extras";

function Sky() {
  const texture = cached("sky-2", makeSkyTexture2);
  return (
    <mesh position={[0, 1, -26]} renderOrder={-10}>
      <planeGeometry args={[110, 26]} />
      <meshBasicMaterial map={texture} depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

export default Sky;