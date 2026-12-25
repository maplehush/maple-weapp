import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { componentCatalog } from './component-catalog.mjs';
const root = fileURLToPath(new URL('../../', import.meta.url));

const DOCS_DIR = path.join(root, 'docs/components');

const DEV_TRACE_RE = /(Batch\s*\d+|阶段\s*[A-Za-z0-9一二三四五六七八九十]+|Phase\s*\d+)/i;
const SINGLE_LINE_JSON_RE = /```json\s*\n\{\s*"usingComponents":[^\n]+\}\s*\n```/;
const LONG_WXML_RE = /<m-[a-z-]+[^\n>]{85,}>/;

const files = componentCatalog
  .flatMap((group) => group.items.map((item) => item.id + '.md'))
  .sort();

const issues = [];

for (const file of files) {
  const fullPath = path.join(DOCS_DIR, file);
  const content = fs.readFileSync(fullPath, 'utf8');
  const fileIssues = [];

  if (DEV_TRACE_RE.test(content)) fileIssues.push('残留 Batch/阶段/Phase 开发字眼');
  if (!/^##\s+引入/m.test(content)) fileIssues.push('缺少 "## 引入" 二级标题');
  if (!/^##\s+代码演示/m.test(content)) fileIssues.push('缺少 "## 代码演示" 二级标题');
  if (!/^##\s+API/m.test(content)) fileIssues.push('缺少 "## API" 二级标题');
  if (SINGLE_LINE_JSON_RE.test(content)) fileIssues.push('usingComponents JSON 未多行格式化');
  if (LONG_WXML_RE.test(content)) fileIssues.push('存在超长单行 WXML 标签未换行');
  if (/^\|\s*属性\s*\|\s*默认值\s*\|/m.test(content)) {
    fileIssues.push('Props 表格缺少 "类型" 列');
  }

  if (fileIssues.length) {
    issues.push({ file, problems: fileIssues });
  }
}

console.log(`\n已扫描 ${files.length} 份组件文档：`);
if (issues.length === 0) {
  console.log('✅ 全部 68 套主入口文档结构与格式符合统一规范。');
} else {
  console.log(`⚠️ 尚有 ${issues.length} 份文档待整改：`);
  for (const item of issues) {
    console.log(`  - ${item.file}: ${item.problems.join('；')}`);
  }
  process.exitCode = 1;
}
