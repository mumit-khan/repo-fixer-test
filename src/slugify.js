"use strict";

// Convert a string into a URL-safe slug: lowercase, alphanumeric and
// hyphens only, with runs of whitespace collapsed to a single hyphen.
function slugify(str) {
  if (typeof str !== "string") throw new TypeError("str must be a string");
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

module.exports = { slugify };
