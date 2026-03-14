// Challenge: Highest and Lowest
// Platform: CodeWars
// Language: JavaScript (ES6)

function highAndLow(numbers) {
  const nums = numbers.split(" ").map(Number);
  return Math.max(...nums) + " " + Math.min(...nums);
}
