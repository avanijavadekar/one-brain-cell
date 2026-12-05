import { useState } from "react";
import Brain from "../components/Brain/Brain";
import { expressionNames } from "../components/Brain/expressions";
import type { ExpressionName } from "../components/Brain/expressions";
import "./BrainPreview.css";

function BrainPreview() {
  const [selected, setSelected] = useState<ExpressionName>("happy");

  return (
    <main className="brain-preview">
      <h1 className="brain-preview__title">Meet the brain</h1>
      <p className="brain-preview__note">(temporary preview page)</p>

      <div className="brain-preview__stage">
        <Brain expression={selected} size={280} />
      </div>

      <div className="brain-preview__buttons">
        {expressionNames.map((name) => (
          <button
            key={name}
            className={`brain-preview__button ${name === selected ? "is-selected" : ""}`}
            onClick={() => setSelected(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <h2>All expressions</h2>
      <div className="brain-preview__grid">
        {expressionNames.map((name) => (
          <div className="brain-preview__card" key={name}>
            <Brain expression={name} size={120} />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

export default BrainPreview;