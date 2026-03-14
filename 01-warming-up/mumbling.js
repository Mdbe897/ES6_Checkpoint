// Challenge: Mumbling
// Platform: CodeWars
// Language: JavaScript (ES6)

function accum(s) {
  return s
    .split("")
    .map((char, index) => char.toUpperCase() + char.toLowerCase().repeat(index))
    .join("-");
}
