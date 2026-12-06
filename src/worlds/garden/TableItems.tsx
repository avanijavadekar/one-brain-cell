import { cached } from "./painting";
import { makeStrawberryBasketTexture, makeTeacupTexture } from "./tableArt";
import { PaintedSprite, Shadow } from "./Props";

type Position = [number, number, number];

// ---------- Basket of strawberries ----------
export function StrawberryBasket({ position }: { position: Position }) {
  const texture = cached("strawberry-basket", makeStrawberryBasketTexture);
  const [x, y, z] = position;
  return (
    <>
      <Shadow position={[x, z]} size={1.1} />
      <PaintedSprite texture={texture} position={[x, y - 0.03, z]} width={0.95} height={0.95} />
    </>
  );
}

// ---------- Cup and saucer ----------
export function Teacup({ position }: { position: Position }) {
  const texture = cached("teacup", makeTeacupTexture);
  const [x, y, z] = position;
  return (
    <>
      <Shadow position={[x, z]} size={0.8} />
      <PaintedSprite texture={texture} position={[x, y - 0.03, z]} width={0.62} height={0.465} />
    </>
  );
}