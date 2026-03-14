// Detect Pangram
// https://www.codewars.com/kata/545cedaa9943f7fe7b000048

function isPangram(string) {
  // Convert to lowercase and keep only letters
  const letters = string.toLowerCase().match(/[a-z]/g);
  if (!letters) return false;

  // Create a Set of letters to remove duplicates
  const uniqueLetters = new Set(letters);

  // If the Set has 26 letters, it’s a pangram
  return uniqueLetters.size === 26;
}