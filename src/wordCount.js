"use strict";

// Count the number of whitespace-separated words in `str`.
function countWords(str) {
  if (typeof str !== "string") throw new TypeError("str must be a string");
  if (str.trim().length === 0) return 0;
  return str.trim().split(/\s+/).length;
}

// Count characters in `str`. When `includeSpaces` is false, whitespace
// characters are excluded from the count.
function countChars(str, includeSpaces = true) {
  if (typeof str !== "string") throw new TypeError("str must be a string");
  return includeSpaces ? str.length : str.replace(/\s/g, "").length;
}

module.exports = { countWords, countChars };
