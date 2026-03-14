// Challenge: Exes and Ohs
// Platform: CodeWars
// Language: JavaScript (ES6)

function XO(str) {
  str = str.toLowerCase();
  const xCount = (str.match(/x/g) || []).length;
  const oCount = (str.match(/o/g) || []).length;
  return xCount === oCount;
}
