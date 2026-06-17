const { slugify } = require("../src/slugify");

describe("slugify", () => {
  test("converts to lowercase", () => {
    expect(slugify("Hello")).toBe("hello");
  });

  test("replaces spaces with hyphens", () => {
    expect(slugify("foo bar")).toBe("foo-bar");
  });

  test("removes characters that are not alphanumeric or hyphens", () => {
    expect(slugify("hello, world!")).toBe("hello-world");
  });

  test("collapses multiple consecutive hyphens into one", () => {
    // Bug: missing .replace(/-+/g, '-') step — returns 'hello---world'
    expect(slugify("hello - world")).toBe("hello-world");
  });

  test("trims leading and trailing hyphens", () => {
    expect(slugify("--hello--")).toBe("hello");
  });

  test("handles multiple spaces between words", () => {
    expect(slugify("foo   bar")).toBe("foo-bar");
  });

  test("throws TypeError for non-string input", () => {
    expect(() => slugify(42)).toThrow(TypeError);
  });
});
