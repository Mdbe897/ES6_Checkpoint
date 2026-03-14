function arithmetic(a, b, operator){
  const ops = {
    add: (x, y) => x + y,
    subtract: (x, y) => x - y,
    multiply: (x, y) => x * y,
    divide: (x, y) => x / y
  };
  return ops[operator](a, b);
}