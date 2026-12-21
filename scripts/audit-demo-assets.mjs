import fs from "node:fs/promises";
import path from "node:path";
import { ASSETS, jpegSize, MAX_BYTES } from "./download-demo-images.mjs";

export async function auditDemoAssets(root) {
  const example = path.join(root, "example"),
    assets = path.join(example, "assets/demo");
  const entries = await fs.readdir(assets);
  const pngs = ["empty-custom.png", "result-custom.png"];
  const names = [...ASSETS.map((asset) => asset.file), ...pngs].sort();
  if (JSON.stringify(entries.sort()) !== JSON.stringify(names))
    throw new Error("演示图片池必须包含 8 张 JPEG 与 2 张 PNG 插画");
  let totalBytes = 0;
  for (const file of names) {
    const data = await fs.readFile(path.join(assets, file));
    if (file.endsWith(".png")) {
      if (
        data.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a" ||
        data.length < 24
      )
        throw new Error(`PNG 插画无效: ${file}`);
      const expected = file === "empty-custom.png" ? [320, 240] : [256, 256];
      if (
        data.readUInt32BE(16) !== expected[0] ||
        data.readUInt32BE(20) !== expected[1]
      )
        throw new Error(`PNG 尺寸不正确: ${file}`);
    } else {
      const size = jpegSize(data);
      const expected = Number(file.match(/scene-(\d)/)?.[1]) <= 3
        ? [640, 420]
        : [640, 640];
      const validSize = size && (file.startsWith("avatar-")
        ? size.width === size.height && [200, 256].includes(size.width)
        : size.width === expected[0] && size.height === expected[1]);
      if (!validSize)
        throw new Error(`图片格式或尺寸不正确: ${file}`);
    }
    totalBytes += data.length;
  }
  if (totalBytes > MAX_BYTES)
    throw new Error(`演示图片超过 180KB: ${totalBytes} bytes`);
  async function scan(folder) {
    for (const entry of await fs.readdir(folder, { withFileTypes: true })) {
      if (entry.name === "miniprogram_npm" || entry.name === "assets") continue;
      const file = path.join(folder, entry.name);
      if (entry.isDirectory()) {
        await scan(file);
        continue;
      }
      if (!/\.(?:ts|js|wxml|wxss|scss|json)$/.test(file)) continue;
      const text = (await fs.readFile(file, "utf8")).replaceAll(
        "http://www.w3.org/2000/svg",
        "",
      );
      if (/https?:\/\//.test(text))
        throw new Error(`展台运行代码包含外链: ${path.relative(root, file)}`);
      for (const match of text.matchAll(/['"](\/assets\/[^'"\s]+)['"]/g)) {
        if (match[1] === "/assets/demo/not-exist.jpg") continue;
        await fs.access(path.join(example, match[1].slice(1))).catch(() => {
          throw new Error(`本地资源不存在: ${match[1]}`);
        });
      }
    }
  }
  await scan(example);
  return { count: names.length, totalBytes };
}
