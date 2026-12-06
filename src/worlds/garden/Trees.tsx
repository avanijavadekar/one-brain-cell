import { cached, makeTrunkTexture } from "./painting";
import { makeCanopyTexture2 } from "./extras";
import type { CanopyKind } from "./extras";
import { PaintedSprite, Shadow } from "./Props";

type Position = [number, number, number];

type TreeProps = {
  position: Position;
  scale?: number;
  kind?: CanopyKind;
  seed?: number;
};

export function Tree({ position, scale = 1, kind = "leaf", seed = 5 }: TreeProps) {
  const trunk = cached("trunk", makeTrunkTexture);
  const canopy = cached(`canopy-${kind}-${seed}`, () => makeCanopyTexture2(seed, kind));
  const [x, y, z] = position;

  return (
    <>
      <Shadow position={[x, z]} size={3 * scale} />
      <PaintedSprite texture={trunk} position={[x, y, z]} width={1.5 * scale} height={3.4 * scale} />
      <PaintedSprite
        texture={canopy}
        position={[x, y + 2.6 * scale, z - 0.2]}
        width={6.5 * scale}
        height={6.5 * scale}
        sway={0.004}
        phase={seed}
      />
    </>
  );
}