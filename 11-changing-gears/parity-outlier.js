function findOutlier(integers) {
  const evens = integers.filter(n => n % 2 === 0);
  const odds  = integers.filter(n => n % 2 !== 0);
  return evens.length === 1 ? evens[0] : odds[0];
}