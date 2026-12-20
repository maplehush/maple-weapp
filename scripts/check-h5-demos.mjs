import { companionParents } from "../docs/scripts/component-catalog.mjs";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
const registry = path.join(root, "docs/.vitepress/theme/demos/index.ts");
const source = ts.createSourceFile(
  registry,
  await fs.readFile(registry, "utf8"),
  ts.ScriptTarget.Latest,
  true,
);
const registered = new Set();
function visit(node) {
  if (
    ts.isVariableDeclaration(node) &&
    node.name.getText(source) === "DEMO_MAP" &&
    node.initializer &&
    ts.isObjectLiteralExpression(node.initializer)
  ) {
    for (const property of node.initializer.properties)
      if (property.name && "text" in property.name)
        registered.add(property.name.text);
  }
  ts.forEachChild(node, visit);
}
visit(source);
if (!registered.size) throw new Error("无法解析 H5 演示注册表 DEMO_MAP");
// Companion components are demonstrated as part of a parent, rather than pretending
// their reference-only pages have an independent interactive phone preview.
const companions = companionParents;
const folder = path.join(root, "docs/components");
const files = (await fs.readdir(folder)).filter(
  (file) => file.endsWith(".md") && file !== "index.md" && file !== "overview.md",
);
const missing = [],
  references = [];
let previews = 0;
for (const file of files) {
  const text = await fs.readFile(path.join(folder, file), "utf8");
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
  const match = /^demoId:\s*(?:"([^"]+)"|'([^']+)'|([\w-]+))/m.exec(
    frontmatter,
  );
  const id = match?.[1] ?? match?.[2] ?? match?.[3];
  const slug = file.slice(0, -3);
  if (id) {
    previews++;
    if (!registered.has(id)) missing.push(`${slug} -> ${id}`);
  } else {
    const parent = companions[slug];
    if (!parent || !registered.has(parent))
      missing.push(`${slug}（没有可用的主演示或配套映射）`);
    else references.push(`${slug} -> ${parent}`);
  }
}
for (const node of source.statements) {
  if (
    !ts.isImportDeclaration(node) ||
    !ts.isStringLiteral(node.moduleSpecifier)
  )
    continue;
  const name = node.moduleSpecifier.text;
  if (name.endsWith(".vue"))
    await fs.access(path.resolve(path.dirname(registry), name));
}
console.log(
  `[H5] ${files.length} 篇组件文档，${previews} 个预览路由，${registered.size} 个已注册演示，${references.length} 篇配套参考页。`,
);
if (missing.length) throw new Error(`缺少 H5 演示：\n${missing.join("\n")}`);
console.log("[H5] 需预览页面全部覆盖；配套参考页对应的主演示均已注册。");
