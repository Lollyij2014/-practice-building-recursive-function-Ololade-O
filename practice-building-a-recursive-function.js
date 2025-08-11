function reverseString(str) {
  // Base case
  if (str.length <= 1) {
    return str;
  }

  return str.charAt(str.length - 1) + reverseString(str.substring(0, str.length - 1));
}

console.log(reverseString("hello"));      // Outputs: "olleh"
console.log(reverseString("ololade"));  // Outputs: "edalolo"
console.log(reverseString("f"));          // Outputs: "f"
console.log(reverseString(""));           // Outputs: ""