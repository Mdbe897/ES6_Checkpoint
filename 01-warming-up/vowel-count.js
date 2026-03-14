// Challenge: Vowel Count
// Platform: CodeWars
// Language: JavaScript (ES6)

function getCount(str) {
    const vowels = 'aeiou';  // String of vowels
    let count = 0;

    // Loop through each character in the string
    for (let i = 0; i < str.length; i++) {
        // Check if the character is a vowel
        if (vowels.includes(str[i])) {
            count++;
        }
    }

    return count;
}
