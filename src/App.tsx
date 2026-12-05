import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import ComingSoon from "./pages/ComingSoon";
import BrainPreview from "./pages/BrainPreview";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/brain-preview" element={<BrainPreview />} />

      {/* Placeholders until these pages are really built */}
      <Route
        path="/studio"
        element={
          <ComingSoon
            title="Character studio"
            message="This is where you'll dress up your brain with bows, glasses and hats."
          />
        }
      />
      <Route
        path="/create"
        element={
          <ComingSoon
            title="Create room"
            message="Rooms need the multiplayer server, which comes in a later phase."
          />
        }
      />
      <Route
        path="/join"
        element={
          <ComingSoon
            title="Join room"
            message="Joining with a room code also needs the multiplayer server, coming later."
          />
        }
      />

      {/* Any other address */}
      <Route
        path="*"
        element={
          <ComingSoon
            title="Lost brain"
            message="We couldn't find that page. Even our one brain cell is confused."
          />
        }
      />
    </Routes>
  );
}

export default App;