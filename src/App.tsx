import { useState } from "react";
import "./App.css";

// A list of our colours, so we can show them all with one loop
const colours = [
  { name: "Berry", hex: "#9B287B" },
  { name: "Plum", hex: "#5C164E" },
  { name: "Aubergine", hex: "#402039" },
  { name: "Ink", hex: "#170F11" },
  { name: "Sky", hex: "#68C5DB" },
  { name: "Cream", hex: "#F9DBBD" },
  { name: "Blush", hex: "#FFA5AB" },
  { name: "Soft pink", hex: "#F7B8C8" },
  { name: "Sage", hex: "#A9C98A" },
  { name: "Honey", hex: "#E8B86D" },
];

function App() {
  // "count" remembers a number; "setCount" changes it
  const [count, setCount] = useState(0);

  return (
    <main className="preview">
      <h1 className="preview__title">One Brain Cell</h1>
      <p className="preview__note">
        (design system test page, the real landing page comes soon!)
      </p>

      <h2>Colours</h2>
      <div className="preview__swatches">
        {colours.map((colour) => (
          <div className="swatch" key={colour.name}>
            <div
              className="swatch__colour"
              style={{ background: colour.hex }}
            />
            <div className="swatch__label">
              <strong>{colour.name}</strong>
              {colour.hex}
            </div>
          </div>
        ))}
      </div>

      <h2>Fonts</h2>
      <p style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem" }}>
        Fredoka: headings, buttons and scores
      </p>
      <p style={{ fontFamily: "var(--font-hand)", fontSize: "1.6rem" }}>
        Kalam: what is the best thing to put on toast?
      </p>
      <p>Nunito Sans: friendly, readable body text for instructions.</p>

      <h2 style={{ marginTop: "var(--space-6)" }}>Button test</h2>
      <button className="button" onClick={() => setCount(count + 1)}>
        Brain cells found: {count}
      </button>
    </main>
  );
}

export default App;