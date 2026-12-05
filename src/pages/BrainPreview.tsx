import { useState } from "react";
import Brain from "../components/Brain/Brain";
import { expressionNames } from "../components/Brain/expressions";
import type { ExpressionName } from "../components/Brain/expressions";
import { accessoriesIn, emptyLook } from "../components/Brain/accessories";
import type { AccessoryCategory, BrainLook } from "../components/Brain/accessories";
import "./BrainPreview.css";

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
  // One extra "slot" means there is a chance of choosing nothing
  const index = Math.floor(Math.random() * (options.length + 1));
  return index === options.length ? null : options[index].id;
}

function BrainPreview() {
  const [expression, setExpression] = useState<ExpressionName>("happy");
  const [look, setLook] = useState<BrainLook>(emptyLook);

  // Change one category of the look, keeping the others the same
  function choose(category: AccessoryCategory, id: string | null) {
    setLook({ ...look, [category]: id });
  }

  function randomise() {
    setExpression(pickRandom(expressionNames));
    setLook({
      headwear: randomChoice("headwear"),
      eyewear: randomChoice("eyewear"),
      neckwear: randomChoice("neckwear"),
    });
  }

  function reset() {
    setLook(emptyLook);
    setExpression("happy");
  }

  return (
    <main className="brain-preview">
      <h1 className="brain-preview__title">Meet the brain</h1>
      <p className="brain-preview__note">(temporary preview page)</p>

      <div className="brain-preview__layout">
        {/* Left column: the brain, which stays on screen while you scroll */}
        <div className="brain-preview__stage">
          <Brain expression={expression} look={look} size={280} />
        </div>

        {/* Right column: all the controls, which scroll */}
        <div className="brain-preview__controls">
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
                <button
                  key={name}
                  className={`option ${name === expression ? "is-selected" : ""}`}
                  onClick={() => setExpression(name)}
                >
                  {name}
                </button>
              ))}
            </div>
          </section>

          {categories.map((category) => (
            <section className="picker" key={category.key}>
              <h2 className="picker__title">{category.label}</h2>
              <div className="picker__options">
                <button
                  className={`option ${look[category.key] === null ? "is-selected" : ""}`}
                  onClick={() => choose(category.key, null)}
                >
                  None
                </button>
                {accessoriesIn(category.key).map((item) => (
                  <button
                    key={item.id}
                    className={`option ${look[category.key] === item.id ? "is-selected" : ""}`}
                    onClick={() => choose(category.key, item.id)}
                  >
                    {item.name}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}

export default BrainPreview;