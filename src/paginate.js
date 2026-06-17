"use strict";

// Return the number of pages needed to show `itemCount` items at
// `pageSize` items per page.
function totalPages(itemCount, pageSize) {
  if (typeof pageSize !== "number" || pageSize <= 0)
    throw new RangeError("pageSize must be a positive number");
  return Math.ceil(itemCount / pageSize);
}

// Slice `items` to the requested 1-based `page` at `pageSize` items
// per page. Returns the slice plus navigation flags.
function getPage(items, page, pageSize) {
  if (!Array.isArray(items)) throw new TypeError("items must be an array");
  if (typeof pageSize !== "number" || pageSize <= 0)
    throw new RangeError("pageSize must be a positive number");
  if (typeof page !== "number" || page < 1 || !Number.isInteger(page))
    throw new RangeError("page must be a positive integer");
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  return {
    items: items.slice(start, end),
    page,
    pageSize,
    hasNext: end < items.length,
    hasPrev: page > 1,
  };
}

module.exports = { totalPages, getPage };
