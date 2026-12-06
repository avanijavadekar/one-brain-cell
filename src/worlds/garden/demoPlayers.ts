import { expressionNames } from "../../components/Brain/expressions";
import { accessoriesIn } from "../../components/Brain/accessories";
import type { AccessoryCategory } from "../../components/Brain/accessories";
import type { Profile } from "../../lib/profile";
import { makeRandom } from "./painting";
import { seatFillOrder } from "./config";
import type { SeatedPlayer } from "./Seats";

// Choose an accessory (or nothing) for one category
function randomItem(r: () => number, category: AccessoryCategory): string | null {
  const options = accessoriesIn(category);
  const index = Math.floor(r() * (options.length + 1)); // one extra slot means "nothing"
  return index === options.length ? null : options[index].id;
}

// DEMO ONLY: builds a table of brains for previewing the scene.
// Seat 1 is the real saved brain from the studio; the rest are random.
export function makeDemoPlayers(count: number, shuffle: number, you: Profile): SeatedPlayer[] {
  const players: SeatedPlayer[] = [];

  for (let i = 0; i < count; i++) {
    const seat = seatFillOrder[i];

    if (i === 0) {
      players.push({
        seat,
        name: you.name.trim() || "You",
        expression: you.expression,
        look: you.look,
      });
      continue;
    }

    const r = makeRandom(shuffle * 1000 + i * 17);
    players.push({
      seat,
      name: `Demo ${i + 1}`,
      expression: expressionNames[Math.floor(r() * expressionNames.length)],
      look: {
        headwear: randomItem(r, "headwear"),
        eyewear: randomItem(r, "eyewear"),
        neckwear: randomItem(r, "neckwear"),
      },
    });
  }

  return players;
}