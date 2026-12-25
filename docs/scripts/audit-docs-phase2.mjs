import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
const root = fileURLToPath(new URL('../../', import.meta.url));
const samples = [
  ['button', 'basic/ButtonDemo.vue', ['基础类型', '按钮形态', '尺寸与形状', '禁用与加载状态']],
  ['checkbox', 'form/CheckboxDemo.vue', ['基础用法', '复选框组', '自定义形状', '禁用状态']],
  ['picker', 'form/PickerDemo.vue', ['单列选择', '省市多列联动']],
  ['floating-panel', 'feedback/FloatingPanelDemo.vue', ['基础三档吸附', '允许内容区拖动']],
];
for (const [id, demo, expected] of samples) {
  const markdown = await readFile(join(root, 'src', id, 'README.md'), 'utf8');
  const page = await readFile(join(root, 'docs/components', `${id}.md`), 'utf8');
  const vue = await readFile(join(root, 'docs/.vitepress/theme/demos', demo), 'utf8');
  const sections = [...markdown.matchAll(/^## (.+)$/gm)].map(match => match[1].trim());
  assert.deepEqual(sections, ['引入', '代码演示', 'API'], `${id}: 文档骨架`);
  for (const [label, text] of [['源码', markdown], ['生成页', page]]) {
    const examples = text.split('## 代码演示')[1]?.split('## API')[0] || '';
    const titles = [...examples.matchAll(/^### (.+)$/gm)].map(match => match[1].trim());
    assert.deepEqual(titles, expected, `${id}: ${label}场景`);
  }
  const titles = [...vue.matchAll(/<h3\b[^>]*class="[^"]*\bm-demo-section-title\b[^"]*"[^>]*>([\s\S]*?)<\/h3>/g)].map(match => match[1].trim());
  assert.deepEqual(titles, expected, `${id}: H5 场景映射`);
  assert(!/<input\b[^>]*type=["']checkbox["']/.test(vue), `${id}: 禁止原生 checkbox`);
  console.log(`[场景] ${id}: ${expected.length} 个标题、顺序和生成页面一致`);
}
