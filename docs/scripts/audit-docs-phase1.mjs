import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../../', import.meta.url));

const TARGET_DIRS = [
  path.join(root, 'src'),
  path.join(root, 'docs/components'),
];

// 1. 匹配开发过程痕迹标题（Batch / 阶段 / Phase）
const DEV_TRACE_RE = /^#{1,6}\s+.*(Batch\s*\d+|阶段\s*[A-Za-z0-9一二三四五六七八九十]+|Phase\s*\d+)/gim;
// 2. 匹配压缩成单行的 usingComponents JSON
const SINGLE_LINE_JSON_RE = /```json\s*\n\{\s*"usingComponents":[^\n]+\}\s*\n```/g;
// 3. 匹配超过 90 字符的单行 WXML 标签
const LONG_WXML_LINE_RE = /<m-[a-z-]+[^\n>]{85,}>/g;

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, files);
    } else if (entry.name.endsWith('.md')) {
      files.push(full);
    }
  }
  return files;
}

const report = { devTraces: [], singleLineJson: [], longWxml: [] };

for (const dir of TARGET_DIRS) {
  for (const file of walk(dir)) {
    const rel = path.relative(process.cwd(), file);
    const content = fs.readFileSync(file, 'utf8');

    DEV_TRACE_RE.lastIndex = SINGLE_LINE_JSON_RE.lastIndex = LONG_WXML_LINE_RE.lastIndex = 0;
    const traceMatches = content.match(DEV_TRACE_RE);
    if (traceMatches) {
      report.devTraces.push({ file: rel, matches: traceMatches });
    }
    if (SINGLE_LINE_JSON_RE.test(content)) {
      report.singleLineJson.push(rel);
    }
    const wxmlMatches = content.match(LONG_WXML_LINE_RE);
    if (wxmlMatches) {
      report.longWxml.push({ file: rel, count: wxmlMatches.length });
    }
  }
}

console.log('\n=== 1. 残留开发痕迹标题（Batch / 阶段 / Phase） ===');
console.log(report.devTraces.length ? report.devTraces : '✅ 无残留');

console.log('\n=== 2. 单行 JSON 引入代码块 ===');
console.log(report.singleLineJson.length ? report.singleLineJson : '✅ 全部已多行格式化');

console.log('\n=== 3. 超长单行 WXML 标签（建议按属性换行） ===');
console.log(report.longWxml.length ? report.longWxml : '✅ 无超长单行标签');
if (report.devTraces.length || report.singleLineJson.length || report.longWxml.length) process.exitCode = 1;
