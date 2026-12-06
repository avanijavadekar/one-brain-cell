import { expressionNames } from "../components/Brain/expressions";
import type { ExpressionName } from "../components/Brain/expressions";
import { emptyLook, findAccessory } from "../components/Brain/accessories";
import type { AccessoryCategory, BrainLook } from "../components/Brain/accessories";

// Everything that makes one player's brain theirs
export type Profile = {
  name: string;
  expression: ExpressionName;
  look: BrainLook;
};

export const MAX_NAME_LENGTH = 16;

export const defaultProfile: Profile = {
  name: "",
  expression: "happy",
  look: emptyLook,
};

// The label our data is stored under in the browser
const STORAGE_KEY = "one-brain-cell-profile";

// Keep an accessory id only if it still exists in the right category
function checkAccessory(id: unknown, category: AccessoryCategory): string | null {
  if (typeof id !== "string") return null;
  const found = findAccessory(id);
  return found && found.category === category ? found.id : null;
}

// Read the saved brain. Anything missing or broken falls back to defaults.
export function loadProfile(): Profile {
  try {
    const text = localStorage.getItem(STORAGE_KEY);
    if (!text) return defaultProfile;

    const data = JSON.parse(text);
    const expression = expressionNames.includes(data.expression)
      ? (data.expression as ExpressionName)
      : defaultProfile.expression;

    return {
      name: typeof data.name === "string" ? data.name.slice(0, MAX_NAME_LENGTH) : "",
      expression,
      look: {
        headwear: checkAccessory(data.look?.headwear, "headwear"),
        eyewear: checkAccessory(data.look?.eyewear, "eyewear"),
        neckwear: checkAccessory(data.look?.neckwear, "neckwear"),
      },
    };
  } catch {
    return defaultProfile;
  }
}

// Save the brain. Returns false if the browser refused (e.g. private mode).
export function saveProfile(profile: Profile): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
    return true;
  } catch {
    return false;
  }
}