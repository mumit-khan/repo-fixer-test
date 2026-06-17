"use strict";

const { truncate } = require("./src/truncate");
const { slugify } = require("./src/slugify");
const { totalPages, getPage } = require("./src/paginate");
const { highlight } = require("./src/highlight");
const { countWords, countChars } = require("./src/wordCount");

module.exports = { truncate, slugify, totalPages, getPage, highlight, countWords, countChars };
