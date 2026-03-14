// Challenge: Get the Middle Character
// Platform: CodeWars
// Language: JavaScript (ES6)

function getMiddle(s) {
  const mid = s.length / 2;

  if (s.length % 2 === 0) {
    return s.slice(mid - 1, mid + 1);
  } else {
    return s.slice(Math.floor(mid), Math.floor(mid) + 1);
  }
}
