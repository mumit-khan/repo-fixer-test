const { highlight } = require("../src/highlight");

describe("highlight", () => {
  test("wraps an exact-case match with default markers", () => {
    expect(highlight("hello world", "world")).toBe("hello **world**");
  });

  test("preserves original casing of the matched text", () => {
    // Bug: uses `term` in the replacement instead of the matched substring
    expect(highlight("Hello World", "world")).toBe("Hello **World**");
  });

  test("preserves original casing for mixed-case matches", () => {
    expect(highlight("JavaScript is great", "javascript")).toBe(
      "**JavaScript** is great"
    );
  });

  test("highlights all occurrences", () => {
    expect(highlight("the cat sat on the mat", "the")).toBe(
      "**the** cat sat on **the** mat"
    );
  });

  test("supports custom wrapper tags", () => {
    expect(highlight("foo bar", "bar", ["<em>", "</em>"])).toBe(
      "foo <em>bar</em>"
    );
  });

  test("returns text unchanged when term is empty", () => {
    expect(highlight("hello world", "")).toBe("hello world");
  });

  test("throws TypeError for non-string text", () => {
    expect(() => highlight(123, "foo")).toThrow(TypeError);
  });
});
