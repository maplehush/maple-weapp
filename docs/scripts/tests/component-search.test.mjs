import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import ts from "typescript";
const source = await readFile(
  new URL(
    "../../.vitepress/theme/composables/component-search.ts",
    import.meta.url,
  ),
  "utf8",
);
const { outputText } = ts.transpileModule(source, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2022,
    module: ts.ModuleKind.ESNext,
  },
});
const { searchRank } = await import(
  `data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`
);
const entry = {
  en: "CodeInput",
  zh: "验证码输入",
  text: "CodeInput 验证码输入",
  link: "/components/code-input",
  group: "表单组件",
};
test("component search handles names, slugs, Chinese, groups and multiple terms", () => {
  for (const query of [
    "",
    "CODEINPUT",
    "code-input",
    "验证码",
    "表单",
    "code 输入",
    " cdipt ",
  ])
    assert.ok(Number.isFinite(searchRank(entry, query)), query);
  assert.equal(searchRank(entry, "组件不存在abcxyz"), Infinity);
});
test("exact names rank before prefixes, substrings and fuzzy matches", () => {
  assert.equal(searchRank(entry, "codeinput"), 0);
  assert.equal(searchRank(entry, "code"), 1);
  assert.equal(searchRank(entry, "验证码"), 2);
  assert.equal(searchRank(entry, "cdipt"), 3);
});
