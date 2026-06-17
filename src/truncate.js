"use strict";

// Truncate `str` to at most `maxLength` characters. When truncation is
// needed, the string is cut and `ellipsis` is appended so the total
// length stays within the limit.
function truncate(str, maxLength, ellipsis = "…") {
  if (typeof str !== "string") throw new TypeError("str must be a string");
  if (typeof maxLength !== "number" || maxLength < 1)
    throw new RangeError("maxLength must be a positive number");
  if (str.length >= maxLength) {
    return str.slice(0, maxLength - ellipsis.length) + ellipsis;
  }
  return str;
}

module.exports = { truncate };
