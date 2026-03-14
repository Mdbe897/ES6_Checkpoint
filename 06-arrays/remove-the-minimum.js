function removeSmallest(numbers) {
  const index = numbers.indexOf(Math.min(...numbers));
  return numbers.slice(0, index).concat(numbers.slice(index + 1));
}