# textkit

A small Node.js text processing utility library.

## Functions

| Function | Description |
|----------|-------------|
| `truncate(str, maxLength, ellipsis?)` | Truncate a string to a maximum length, appending an ellipsis if cut |
| `slugify(str)` | Convert a string to a URL-safe slug |
| `totalPages(itemCount, pageSize)` | Calculate total page count for a set of items |
| `getPage(items, page, pageSize)` | Slice an array to a specific 1-based page |
| `highlight(text, term, wrapper?)` | Wrap occurrences of a search term with marker strings |
| `countWords(str)` | Count whitespace-separated words |
| `countChars(str, includeSpaces?)` | Count characters, optionally excluding whitespace |

## Installation

```bash
npm install
```

## Usage

```js
const { truncate, slugify, getPage, highlight } = require('textkit');

truncate('Hello, world!', 8);          // 'Hello, …'
slugify('My Blog Post Title');          // 'my-blog-post-title'
getPage([1,2,3,4,5], 2, 2).items;      // [3, 4]
highlight('Hello World', 'world');      // 'Hello **World**'
```

## Tests

```bash
npm test
```
