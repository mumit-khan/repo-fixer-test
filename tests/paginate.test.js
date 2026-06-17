const { totalPages, getPage } = require("../src/paginate");

describe("totalPages", () => {
  test("returns correct count for even division", () => {
    expect(totalPages(10, 5)).toBe(2);
  });

  test("rounds up when items do not divide evenly", () => {
    // Bug: Math.floor returns 3 instead of 4
    expect(totalPages(10, 3)).toBe(4);
  });

  test("returns 1 when itemCount is less than pageSize", () => {
    // Bug: Math.floor(3/10) = 0 instead of 1
    expect(totalPages(3, 10)).toBe(1);
  });

  test("throws RangeError for non-positive pageSize", () => {
    expect(() => totalPages(10, 0)).toThrow(RangeError);
  });
});

describe("getPage", () => {
  const items = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  test("returns correct slice for first page", () => {
    expect(getPage(items, 1, 3).items).toEqual([1, 2, 3]);
  });

  test("returns correct slice for middle page", () => {
    expect(getPage(items, 2, 3).items).toEqual([4, 5, 6]);
  });

  test("returns partial slice for last page", () => {
    expect(getPage(items, 4, 3).items).toEqual([10]);
  });

  test("hasNext is true when more pages follow", () => {
    expect(getPage(items, 1, 3).hasNext).toBe(true);
  });

  test("hasNext is false on last page", () => {
    expect(getPage(items, 4, 3).hasNext).toBe(false);
  });

  test("hasPrev is false on first page", () => {
    expect(getPage(items, 1, 3).hasPrev).toBe(false);
  });

  test("hasPrev is true on subsequent pages", () => {
    expect(getPage(items, 2, 3).hasPrev).toBe(true);
  });

  test("throws TypeError for non-array items", () => {
    expect(() => getPage("not an array", 1, 3)).toThrow(TypeError);
  });
});
