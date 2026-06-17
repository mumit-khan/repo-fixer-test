const { countWords, countChars } = require("../src/wordCount");

describe("countWords", () => {
  test("counts words in a normal sentence", () => {
    expect(countWords("hello world foo")).toBe(3);
  });

  test("handles multiple spaces between words", () => {
    expect(countWords("hello   world")).toBe(2);
  });

  test("returns 0 for an empty string", () => {
    expect(countWords("")).toBe(0);
  });

  test("returns 0 for a whitespace-only string", () => {
    expect(countWords("   ")).toBe(0);
  });

  test("counts a single word", () => {
    expect(countWords("hello")).toBe(1);
  });

  test("throws TypeError for non-string input", () => {
    expect(() => countWords(42)).toThrow(TypeError);
  });
});

describe("countChars", () => {
  test("counts all characters including spaces by default", () => {
    expect(countChars("hello world")).toBe(11);
  });

  test("excludes spaces when includeSpaces is false", () => {
    expect(countChars("hello world", false)).toBe(10);
  });

  test("returns 0 for an empty string", () => {
    expect(countChars("")).toBe(0);
  });

  test("throws TypeError for non-string input", () => {
    expect(() => countChars(42)).toThrow(TypeError);
  });
});
