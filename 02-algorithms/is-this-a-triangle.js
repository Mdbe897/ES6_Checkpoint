// Challenge: Is this a triangle?
// Platform: CodeWars
// Language: JavaScript (ES6)

const isTriangle = (a, b, c) =>
  a + b > c && a + c > b && b + c > a;
