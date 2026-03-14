function capitals(word) {
  return [...word]
    .map((c, i) => (c === c.toUpperCase() ? i : -1))
    .filter(i => i !== -1);
}