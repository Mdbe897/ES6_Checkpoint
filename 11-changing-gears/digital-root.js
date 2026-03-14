function digitalRoot(n) {
  while (n > 9) {
    n = String(n)
          .split('')
          .map(Number)
          .reduce((a, b) => a + b, 0);
  }
  return n;
}