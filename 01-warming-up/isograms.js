// Challenge: Isograms
// Platform: CodeWars
// Language: JavaScript (ES6)

function isIsogram(str) {
  str = str.toLowerCase();
  const letters = new Set(str);
  return letters.size === str.length;
}
