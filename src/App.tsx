import { Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import ComingSoon from "./pages/ComingSoon";
import Studio from "./pages/Studio";
import Garden from "./pages/Garden";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/studio" element={<Studio />} />
      <Route path="/garden" element={<Garden />} />

      {/* Placeholders until these pages are really built */}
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