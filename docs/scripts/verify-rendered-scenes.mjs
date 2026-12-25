import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { componentCatalog } from './component-catalog.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const decode = (text) =>
  text
    .replace(/<[^>]*>/g, '')
    .replace(/&#(?:x([\da-f]+)|(\d+));/gi, (_, hex, decimal) =>
      String.fromCodePoint(parseInt(hex || decimal, hex ? 16 : 10)),
    )
    .replace(
      /&(amp|lt|gt|quot|apos);/g,
      (_, entity) => ({ amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" })[entity],
    )
    .replace(/[\u200b#]/g, '')
    .trim();

let total = 0;
for (const { items } of componentCatalog) {
  for (const { id } of items) {
    const source = await readFile(path.join(root, 'src', id, 'README.md'), 'utf8');
    const generated = await readFile(path.join(root, 'docs/components', `${id}.md`), 'utf8');
    const html = await readFile(
      path.join(root, 'docs/.vitepress/dist/components', `${id}.html`),
      'utf8',
    );
    const titles = (markdown) =>
      [
        ...(markdown.split('## 代码演示')[1]?.split('## API')[0] || '').matchAll(/^### (.+)$/gm),
      ].map((match) => match[1].trim());
    const expected = titles(source);
    const rendered = [
      ...html.matchAll(
        /<h3\b[^>]*class="[^"]*\bm-demo-section-title\b[^"]*"[^>]*>([\s\S]*?)<\/h3>/g,
      ),
    ].map((match) => decode(match[1]));
    assert(expected.length > 0, `${id}: 缺少演示场景`);
    assert.deepEqual(titles(generated), expected, `${id}: 文档同步后的场景发生变化`);
    assert.deepEqual(rendered, expected, `${id}: 文档与实际渲染的手机场景标题或顺序不一致`);
    total += expected.length;
  }
}
console.log(`[场景映射] 68 套组件、${total} 个场景：源码文档、生成文档、H5 渲染标题与顺序一致。`);
