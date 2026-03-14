// Challenge: Credit Card Mask
// Platform: CodeWars
// Language: JavaScript (ES6)

const maskify = (cc) => {
  return cc.slice(0, -4).replace(/./g, '#') + cc.slice(-4);
};
