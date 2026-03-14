// Challenge: Find the next perfect square!
// Platform: CodeWars
// Language: JavaScript (ES6)

const findNextSquare = (sq) => {
  const root = Math.sqrt(sq);
  return Number.isInteger(root) ? (root + 1) ** 2 : -1;
};
