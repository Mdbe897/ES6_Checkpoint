// Challenge: Shortest Word
// Platform: CodeWars
// Language: JavaScript (ES6)

function findShort(s) {
  return Math.min(...s.split(" ").map(word => word.length));
}
