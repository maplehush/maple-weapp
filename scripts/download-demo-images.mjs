import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const run = promisify(execFile);
export const MAX_BYTES = 180 * 1024;

const OUT_DIR = fileURLToPath(
  new URL("../example/assets/demo/", import.meta.url),
);

export const ASSETS = [
  {
    file: "scene-1.jpg",
    urls: [
      "https://images.unsplash.com/photo-1507371341162-763b5e419408?auto=format&fit=crop&w=640&h=420&q=70&fm=jpg",
      "https://picsum.photos/id/1018/640/420.jpg",
    ],
  },
  {
    file: "scene-2.jpg",
    urls: [
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=640&h=420&q=70&fm=jpg",
      "https://picsum.photos/id/1015/640/420.jpg",
    ],
  },
  {
    file: "scene-3.jpg",
    urls: [
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=640&h=420&q=70&fm=jpg",
      "https://picsum.photos/id/1019/640/420.jpg",
    ],
  },
  {
    file: "scene-4.jpg",
    urls: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=640&h=640&q=70&fm=jpg",
      "https://picsum.photos/id/1039/640/640.jpg",
    ],
  },
  {
    file: "scene-5.jpg",
    urls: [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&h=640&q=70&fm=jpg",
      "https://picsum.photos/id/1043/640/640.jpg",
    ],
  },
  {
    file: "scene-6.jpg",
    urls: [
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=640&h=640&q=70&fm=jpg",
      "https://picsum.photos/id/1050/640/640.jpg",
    ],
  },
  {
    file: "avatar-1.jpg",
    urls: [
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&h=200&q=75&fm=jpg",
      "https://picsum.photos/id/64/200/200.jpg",
    ],
  },
  {
    file: "avatar-2.jpg",
    urls: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=75&fm=jpg",
      "https://picsum.photos/id/65/200/200.jpg",
    ],
  },
];

export function jpegSize(buffer) {
  if (buffer.length < 4 || buffer[0] !== 0xff || buffer[1] !== 0xd8)
    return null;
  for (let i = 2; i + 3 < buffer.length;) {
    if (buffer[i++] !== 0xff) return null;
    while (buffer[i] === 0xff) i++;
    const marker = buffer[i++];
    if (marker === 0xda || marker === 0xd9) return null;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (i + 2 > buffer.length) return null;
    const length = buffer.readUInt16BE(i);
    if (length < 2 || i + length > buffer.length) return null;
    if ([0xc0, 0xc1, 0xc2].includes(marker) && length >= 8)
      return {
        width: buffer.readUInt16BE(i + 5),
        height: buffer.readUInt16BE(i + 3),
      };
    i += length;
  }
  return null;
}

export async function downloadOne(item, fetchImage = fetch) {
  const expected = item.file.startsWith("avatar-")
    ? [200, 200]
    : Number(item.file.match(/scene-(\d+)/)?.[1]) <= 3
      ? [640, 420]
      : [640, 640];
  const errors = [];
  for (const url of item.urls) {
    try {
      const response = await fetchImage(url, {
        signal: AbortSignal.timeout(15000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const buffer = Buffer.from(await response.arrayBuffer());
      const dimensions = jpegSize(buffer);
      if (
        !dimensions ||
        dimensions.width !== expected[0] ||
        dimensions.height !== expected[1]
      )
        throw new Error("Invalid JPEG or unexpected dimensions");
      return buffer;
    } catch (error) {
      errors.push(error.message);
    }
  }
  throw new Error(`下载失败: ${item.file}: ${errors.join("; ")}`);
}

/** Node built-ins only; macOS uses its bundled sips when server compression exceeds the budget. */
export async function preparePool(items, stage, budget = MAX_BYTES) {
  if (items.reduce((sum, item) => sum + item.buffer.length, 0) <= budget)
    return items;
  if (process.platform !== "darwin")
    throw new Error(
      "图片超过 180KB；请使用已提交的压缩资源，或在 macOS 上运行脚本以调用系统 sips 压缩。",
    );
  const originals = path.join(stage, "originals"),
    compressed = path.join(stage, "compressed");
  await fs.mkdir(originals, { recursive: true });
  await fs.mkdir(compressed, { recursive: true });
  for (const item of items)
    await fs.writeFile(path.join(originals, item.file), item.buffer);
  for (const quality of [60, 50, 40, 35, 30, 25, 20, 15, 10]) {
    const candidates = [];
    for (const item of items) {
      const dest = path.join(compressed, item.file);
      await run("/usr/bin/sips", [
        "-s",
        "formatOptions",
        String(quality),
        path.join(originals, item.file),
        "--out",
        dest,
      ]);
      const buffer = await fs.readFile(dest);
      const before = jpegSize(item.buffer),
        after = jpegSize(buffer);
      if (
        !before ||
        !after ||
        before.width !== after.width ||
        before.height !== after.height
      )
        throw new Error(`压缩结果无效: ${item.file}`);
      candidates.push({ file: item.file, buffer });
    }
    const total = candidates.reduce((sum, item) => sum + item.buffer.length, 0);
    if (total <= budget) {
      console.log(
        `系统压缩质量 ${quality}，保持原尺寸，总计 ${(total / 1024).toFixed(1)} KB`,
      );
      return candidates;
    }
  }
  throw new Error("压缩后仍超过 180KB，原资源保持不变。");
}

export async function main() {
  const parent = path.dirname(OUT_DIR);
  await fs.mkdir(parent, { recursive: true });
  const stage = await fs.mkdtemp(path.join(parent, ".demo-images-"));
  try {
    const items = [];
    for (const item of ASSETS) {
      const buffer = await downloadOne(item);
      items.push({ file: item.file, buffer });
      console.log(
        `✔ 下载 ${item.file.padEnd(14)} ${(buffer.length / 1024).toFixed(1)} KB`,
      );
    }
    let illustrationBytes = 0;
    for (const file of ["empty-custom.png", "result-custom.png"]) {
      try {
        illustrationBytes += (await fs.stat(path.join(OUT_DIR, file))).size;
      } catch (error) {
        if (error.code !== "ENOENT") throw error;
      }
    }
    const prepared = await preparePool(
      items,
      stage,
      MAX_BYTES - illustrationBytes,
    );
    for (const item of prepared)
      await fs.writeFile(path.join(stage, item.file), item.buffer);
    await fs.mkdir(OUT_DIR, { recursive: true });
    for (const item of prepared) {
      await fs.rename(
        path.join(stage, item.file),
        path.join(OUT_DIR, item.file),
      );
      console.log(
        `✔ ${item.file.padEnd(14)} ${(item.buffer.length / 1024).toFixed(1)} KB`,
      );
    }
    console.log(
      `全部完成！${prepared.length} 张，总大小 ${(prepared.reduce((sum, item) => sum + item.buffer.length, 0) / 1024).toFixed(1)} KB`,
    );
  } finally {
    await fs.rm(stage, { recursive: true, force: true });
  }
}

if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  main().catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  });
