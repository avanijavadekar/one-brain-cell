// Settings for the Garden Picnic world.
// Other code (like the brains and, later, the multiplayer logic)
// reads from here instead of hard-coding numbers.

export const SEAT_COUNT = 8;
export const SEAT_RADIUS = 2.3; // how far from the basket the seats are

// The 8 seat positions in a circle: [x, y, z]
// (y is height, and 0 is the ground level of the blanket)
export const seatPositions: [number, number, number][] = Array.from(
  { length: SEAT_COUNT },
  (_, i) => {
    const angle = (i / SEAT_COUNT) * Math.PI * 2;
    return [Math.cos(angle) * SEAT_RADIUS, 0, Math.sin(angle) * SEAT_RADIUS];
  }
);

// Colours for this world (from our palette)
export const colours = {
  background: "#f6dcc8",
  grass: "#a9c98a",
  grassDark: "#8fb26e",
  soil: "#7a4a3a",
  blanketRing: "#f7b8c8",
  blanketCentre: "#f9dbbd",
  cushion: "#ffa5ab",
  honey: "#e8b86d",
};
// The order seats get filled as players arrive: the seat nearest the camera first,
// then its neighbours, so a small group looks balanced.
export const seatFillOrder = [2, 1, 3, 0, 4, 7, 5, 6];