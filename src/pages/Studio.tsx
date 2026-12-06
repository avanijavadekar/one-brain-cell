import { useState } from "react";
import type { ReactNode } from "react";
import Brain from "../components/Brain/Brain";
import Button from "../components/Button/Button";
import { expressionNames } from "../components/Brain/expressions";
import type { ExpressionName } from "../components/Brain/expressions";
import { accessoriesIn, emptyLook } from "../components/Brain/accessories";
import type { AccessoryCategory } from "../components/Brain/accessories";
import {
  AccessoryThumb,
  ExpressionThumb,
  NoneThumb,
} from "../components/Brain/Thumbnails";
import {
  MAX_NAME_LENGTH,
  defaultProfile,
  loadProfile,
  saveProfile,
} from "../lib/profile";
import type { Profile } from "../lib/profile";
import "./Studio.css";

const categories: { key: AccessoryCategory; label: string }[] = [
  { key: "headwear", label: "Headwear" },
  { key: "eyewear", label: "Eyewear" },
  { key: "neckwear", label: "Neckwear" },
];

// Pick a random item from a list
function pickRandom<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

// Randomly choose an accessory (or none) for a category
function randomChoice(category: AccessoryCategory): string | null {
  const options = accessoriesIn(category);
  const index = Math.floor(Math.random() * (options.length + 1));
  return index === options.length ? null : options[index].id;
}

// One picture tile: a drawing on top, a handwritten name underneath
type TileProps = {
  label: string;
  selected: boolean;
  onClick: () => void;
  children: ReactNode;
};

function Tile({ label, selected, onClick, children }: TileProps) {
  return (
    <button
      className={`tile ${selected ? "is-selected" : ""}`}
      onClick={onClick}
      aria-pressed={selected}
    >
      {children}
      <span className="tile__label">{label}</span>
    </button>
  );
}

function Studio() {
  // "saved" is what is stored; "draft" is what you are editing right now
  const [saved, setSaved] = useState<Profile>(loadProfile);
  const [draft, setDraft] = useState<Profile>(saved);
  const [saveFailed, setSaveFailed] = useState(false);

  const hasChanges = JSON.stringify(draft) !== JSON.stringify(saved);

  function setName(name: string) {
    setDraft({ ...draft, name });
  }

  function setExpression(expression: ExpressionName) {
    setDraft({ ...draft, expression });
  }

  function choose(category: AccessoryCategory, id: string | null) {
    setDraft({ ...draft, look: { ...draft.look, [category]: id } });
  }

  function randomise() {
    setDraft({
      ...draft, // keeps the name
      expression: pickRandom(expressionNames),
      look: {
        headwear: randomChoice("headwear"),
        eyewear: randomChoice("eyewear"),
        neckwear: randomChoice("neckwear"),
      },
    });
  }

  function reset() {
    setDraft({ ...defaultProfile, name: draft.name, look: emptyLook });
  }

  function save() {
    const ok = saveProfile(draft);
    setSaveFailed(!ok);
    if (ok) setSaved(draft);
  }

  let status = "All saved on this device";
  if (saveFailed) status = "Couldn't save. Your browser may be blocking storage.";
  else if (hasChanges) status = "You have unsaved changes";

  return (
    <main className="studio">
      <header className="studio__header">
        <Button to="/" variant="ghost">
          Back home
        </Button>
        <h1 className="studio__title">Character studio</h1>
      </header>

      <div className="studio__layout">
        {/* Left column: the brain, which stays on screen while you scroll */}
        <div className="studio__stage">
          <Brain expression={draft.expression} look={draft.look} size={280} />
          <p className="studio__nameplate">{draft.name || "Unnamed brain"}</p>
        </div>

        {/* Right column: all the controls, which scroll */}
        <div className="studio__controls">
          <section className="picker">
            <h2 className="picker__title">Name</h2>
            <div className="name-row">
              <input
                className="name-row__input"
                type="text"
                value={draft.name}
                maxLength={MAX_NAME_LENGTH}
                placeholder="Name your brain"
                aria-label="Brain name"
                onChange={(event) => setName(event.target.value)}
              />
              <button
                className="option option--primary"
                onClick={save}
                disabled={!hasChanges}
              >
                Save brain
              </button>
            </div>
            <p
              className={`studio__status ${hasChanges || saveFailed ? "is-warning" : ""}`}
              role="status"
            >
              {status}
            </p>
          </section>

          <div className="toolbar">
            <button className="option option--primary" onClick={randomise}>
              Give me a brain
            </button>
            <button className="option" onClick={reset}>
              Reset
            </button>
          </div>

          <section className="picker">
            <h2 className="picker__title">Expression</h2>
            <div className="picker__options">
              {expressionNames.map((name) => (
                <Tile
                  key={name}
                  label={name}
                  selected={name === draft.expression}
                  onClick={() => setExpression(name)}
                >
                  <ExpressionThumb name={name} />
                </Tile>
              ))}
            </div>
          </section>

          {categories.map((category) => (
            <section className="picker" key={category.key}>
              <h2 className="picker__title">{category.label}</h2>
              <div className="picker__options">
                <Tile
                  label="None"
                  selected={draft.look[category.key] === null}
                  onClick={() => choose(category.key, null)}
                >
                  <NoneThumb />
                </Tile>
                {accessoriesIn(category.key).map((item) => (
                  <Tile
                    key={item.id}
                    label={item.name}
                    selected={draft.look[category.key] === item.id}
                    onClick={() => choose(category.key, item.id)}
                  >
                    <AccessoryThumb accessory={item} />
                  </Tile>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

export default Studio;