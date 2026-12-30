const assert = require("node:assert");
const { test } = require("node:test");
const fs = require("node:fs");
const path = require("node:path");
const Parser = require("tree-sitter");
const PineScript = require("./index.js");

test("can load grammar and parse Pine Script", () => {
  const parser = new Parser();
  parser.setLanguage(PineScript);
  const sample = fs.readFileSync(path.join(__dirname, "..", "..", "test_parse.pine"), "utf8");
  const tree = parser.parse(sample);
  assert.ok(tree.rootNode);
  assert.strictEqual(tree.rootNode.type, "source_file");
});
