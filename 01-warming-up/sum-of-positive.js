// Challenge: Sum of positive
// Platform: CodeWars
// Language: JavaScript (ES6)

function positiveSum(arr) {
  return arr.filter(n => n > 0).reduce((sum, n) => sum + n, 0);
}
