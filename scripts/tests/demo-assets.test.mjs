import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs/promises";
import path from "node:path";
import os from "node:os";
import {
  ASSETS,
  downloadOne,
  jpegSize,
  MAX_BYTES,
} from "../download-demo-images.mjs";
import { auditDemoAssets } from "../audit-demo-assets.mjs";

test("checked-in demo pool is offline, eight JPEGs plus native PNG illustrations with expected dimensions and <=180KB", async () => {
  const result = await auditDemoAssets(process.cwd());
  assert.equal(result.count, 10);
  assert.ok(result.totalBytes <= MAX_BYTES);
});

test("download validates JPEG bytes/dimensions and uses the fallback instead of storing error HTML", async () => {
  const photo = await fs.readFile("example/assets/demo/scene-1.jpg");
  const html = Buffer.from("<html>Service unavailable</html>");
  let requests = 0;
  const buffer = await downloadOne(ASSETS[0], async () => ({
    ok: true,
    arrayBuffer: async () => (++requests === 1 ? html : photo),
  }));
  assert.equal(requests, 2);
  assert.deepEqual(buffer, photo);
  await assert.rejects(
    downloadOne(ASSETS[0], async () => ({
      ok: true,
      arrayBuffer: async () => html,
    })),
    /下载失败/,
  );
  const avatar = await fs.readFile("example/assets/demo/avatar-1.jpg");
  await assert.rejects(
    downloadOne(ASSETS[0], async () => ({
      ok: true,
      arrayBuffer: async () => avatar,
    })),
    /unexpected dimensions/,
  );
  assert.equal(jpegSize(Buffer.from([0xff, 0xd8, 0xff, 0xc0, 0, 20, 0])), null);
});

test("asset audit rejects accidental remote image reintroduction", async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "demo-audit-"));
  try {
    await fs.mkdir(path.join(root, "example/assets"), { recursive: true });
    await fs.cp("example/assets/demo", path.join(root, "example/assets/demo"), {
      recursive: true,
    });
    await fs.writeFile(
      path.join(root, "example/page.ts"),
      `const image = 'https://example.com/image.jpg';`,
    );
    await assert.rejects(auditDemoAssets(root), /展台运行代码包含外链/);
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
