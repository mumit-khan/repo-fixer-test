"use strict";

// Wrap every occurrence of `term` in `text` with `wrapper[0]` and
// `wrapper[1]`. The match is case-insensitive; original casing is
// preserved in the output.
function highlight(text, term, wrapper = ["**", "**"]) {
  if (typeof text !== "string") throw new TypeError("text must be a string");
  if (typeof term !== "string" || term.length === 0) return text;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(escaped, "gi");
  return text.replace(re, (m) => wrapper[0] + m + wrapper[1]);
}

module.exports = { highlight };
