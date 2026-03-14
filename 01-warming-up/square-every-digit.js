// Challenge: Square Every Digit
// Platform: CodeWars
// Language: JavaScript (ES6)

function squareDigits(num) {
  return Number(
    String(num)
      .split("")
      .map(digit => Math.pow(Number(digit), 2))
      .join("")
  );
}
