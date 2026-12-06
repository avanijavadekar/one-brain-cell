import type { ReactElement } from "react";
import { headwear } from "./catalogue/headwear";
import { eyewear } from "./catalogue/eyewear";
import { neckwear } from "./catalogue/neckwear";

export type AccessoryCategory = "headwear" | "eyewear" | "neckwear";

export type Accessory = {
  id: string;
  name: string;
  category: AccessoryCategory;
  art: ReactElement;
};

// The choices that make up one player's brain
export type BrainLook = {
  headwear: string | null; // an accessory id, or null for none
  eyewear: string | null;
  neckwear: string | null;
};

export const emptyLook: BrainLook = {
  headwear: null,
  eyewear: null,
  neckwear: null,
};

// The whole catalogue, gathered from the three category files
export const accessories: Accessory[] = [...headwear, ...eyewear, ...neckwear];

// Quick lookup: find an accessory by its id
export function findAccessory(id: string | null): Accessory | undefined {
  if (id === null) return undefined;
  return accessories.find((a) => a.id === id);
}

// All accessories of one kind (used to build the picker tiles)
export function accessoriesIn(category: AccessoryCategory): Accessory[] {
  return accessories.filter((a) => a.category === category);
}