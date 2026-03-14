// Challenge: Find the divisors!
// Platform: CodeWars
// Language: JavaScript (ES6)

function divisors(integer) {
  const result = [];

  for (let i = 2; i < integer; i++) {
    if (integer % i === 0) result.push(i);
  }

  return result.length ? result : `${integer} is prime`;
}
