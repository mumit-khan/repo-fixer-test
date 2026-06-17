const { truncate } = require("../src/truncate");

describe("truncate", () => {
  test("returns string unchanged when shorter than maxLength", () => {
    expect(truncate("hello", 10)).toBe("hello");
  });

  test("truncates and appends ellipsis when longer than maxLength", () => {
    expect(truncate("hello world", 8)).toBe("hello w…");
  });

  test("does not truncate when text length equals maxLength", () => {
    // Bug: returns 'hell…' because >= is used instead of >
    expect(truncate("hello", 5)).toBe("hello");
  });

  test("custom ellipsis is respected", () => {
    expect(truncate("hello world", 8, "...")).toBe("hello...");
  });

  test("throws TypeError for non-string input", () => {
    expect(() => truncate(123, 5)).toThrow(TypeError);
  });
});
