// Challenge: Descending Order
// Platform: CodeWars
// Language: JavaScript (ES6)

function descendingOrder(n) {
  return Number(String(n).split("").sort((a, b) => b - a).join(""));
}
