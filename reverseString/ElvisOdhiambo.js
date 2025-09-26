/**
 * Checks if a number is even.
 * @param {number} num - The number to check.
 * @returns {boolean} - Returns true if num is even, false otherwise.
 */
function isEven(num) {
    // If num modulo 2 is 0, it's even
    return num % 2 === 0;
}

// Test cases for isEven
console.log(isEven(4));    // Expected output: true
console.log(isEven(7));    // Expected output: false
console.log(isEven(-2));   // Expected output: true

/**
 * Reverses the input string.
 * @param {string} str - The string to reverse.
 * @returns {string} - The reversed string.
 */
function reverseString(str) {
    // Split the string into an array, reverse it, and join it back
    return str.split('').reverse().join('');
}

// Test cases for reverseString
console.log(reverseString("hello"));  // Expected output: "olleh"
console.log(reverseString("12345"));  // Expected output: "54321"
console.log(reverseString("elvis"));       // Expected output: "sivle"