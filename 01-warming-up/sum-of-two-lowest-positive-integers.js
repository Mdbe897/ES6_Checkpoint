// Challenge: Sum of two lowest positive integers
// Platform: CodeWars
// Language: JavaScript (ES6)

function sumTwoSmallestNumbers(numbers) {
  numbers.sort((a, b) => a - b);
  return numbers[0] + numbers[1];
}
