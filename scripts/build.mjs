import { auditDemoAssets } from './audit-demo-assets.mjs';
import { COMPONENT_ALIASES } from './component-aliases.mjs';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import * as sass from 'sass';
import { syncComponentStats } from './component-inventory.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const src = path.join(root, 'src');
const dist = path.join(root, 'dist');
const examplePackage = path.join(root, 'example/miniprogram_npm/maple-weapp');
const args = process.argv.slice(2);
if (args.some((arg) => arg !== '--watch')) throw new Error('用法：npm run build 或 npm run dev');
const watch = args.includes('--watch');
const require = createRequire(import.meta.url);
const tsc = require.resolve('typescript/bin/tsc');

const sassOnly = new Set(['icon/font.scss', 'styles/mixins.scss', 'styles/theme-vars.scss', 'styles/motion.scss']);
const runtimeAssets = new Set(['.json', '.wxml', '.wxs', '.wxss', '.sjs', '.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif', '.woff', '.woff2', '.ttf']);

function* filesUnder(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* filesUnder(file);
    else if (entry.isFile()) yield file;
  }
}

function copyRuntimeAssets(out) {
  for (const file of filesUnder(src)) {
    const relative = path.relative(src, file).split(path.sep).join('/');
    if (sassOnly.has(relative) || relative === 'icon/icons.config.json') continue;

    const ext = path.extname(relative);
    if (ext === '.scss') {
      const output = path.join(out, relative.replace(/\.scss$/, '.wxss'));
      fs.mkdirSync(path.dirname(output), { recursive: true });
      fs.writeFileSync(output, sass.compile(file, { style: 'expanded' }).css);
    } else if (runtimeAssets.has(ext) || path.basename(file) === 'LICENSE') {
      const output = path.join(out, relative);
      fs.mkdirSync(path.dirname(output), { recursive: true });
      fs.copyFileSync(file, output);
    }
  }
}

function audit(out) {
  const errors = [];
  let components = 0;

  for (const file of filesUnder(out)) {
    const relative = path.relative(out, file);
    const ext = path.extname(file);
    if (ext === '.json') {
      const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
      if (manifest.component !== true) continue;
      if (!COMPONENT_ALIASES[relative.split(path.sep)[0]]) components++;
      for (const target of Object.values(manifest.usingComponents ?? {})) {
        if (typeof target !== 'string' || !/^\.\.?\//.test(target)) {
          errors.push(`${relative}: 组件依赖必须使用相对路径 ${target}`);
          continue;
        }
        const resolved = path.resolve(path.dirname(file), target);
        if (!resolved.startsWith(out + path.sep) || !fs.existsSync(resolved + '.json')) {
          errors.push(`${relative}: 无法在包内解析 ${target}`);
        }
      }
      const stem = file.slice(0, -'.json'.length);
      for (const extension of ['.js', '.d.ts', '.wxml', '.wxss']) {
        if (!fs.existsSync(stem + extension)) errors.push(`${relative}: 缺少 ${extension} 产物`);
      }
    } else if (ext === '.wxss' && fs.readFileSync(file, 'utf8').includes('--m-brand-')) {
      errors.push(`${relative}: 含宿主专用主题变量 --m-brand-*`);
    }
  }

  for (const relative of ['index.js', 'index.d.ts', 'styles/tokens.wxss', 'styles/theme.wxss', 'icon/LICENSE']) {
    if (!fs.existsSync(path.join(out, relative))) errors.push(`缺少 ${relative}`);
  }
  if (!components) errors.push('未找到组件产物');

  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'example/app.json'), 'utf8'));
  for (const [tag, target] of Object.entries(manifest.usingComponents)) {
    if (typeof target === 'string' && target.startsWith('./components/')) {
      const local = path.resolve(root, 'example', target);
      if (!fs.existsSync(local + '.json') || !fs.existsSync(local + '.wxml') ||
          !fs.existsSync(local + '.ts') || !fs.existsSync(local + '.scss')) {
        errors.push(`展台本地组件 ${tag} 缺少源码：${target}`);
      }
      continue;
    }
    if (!/^maple-weapp\/[a-z-]+\/index$/.test(target) ||
        !fs.existsSync(path.join(out, target.slice('maple-weapp/'.length) + '.json'))) {
      errors.push(`展台组件 ${tag} 无法从 npm 包解析：${target}`);
    }
  }
  if (errors.length) throw new Error(`构建体检未通过：\n${errors.map((error) => `  - ${error}`).join('\n')}`);
  return components;
}

function replaceOutput(staged, destination, backup) {
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  if (fs.existsSync(destination)) fs.renameSync(destination, backup);
  try {
    fs.renameSync(staged, destination);
  } catch (error) {
    if (fs.existsSync(backup)) fs.renameSync(backup, destination);
    throw error;
  }
}

async function build() {
  await syncComponentStats();
  await auditDemoAssets(root);
  const staging = fs.mkdtempSync(path.join(root, '.build-'));
  const stagedDist = path.join(staging, 'dist');
  const stagedExample = path.join(staging, 'example-package');
  try {
    execFileSync(process.execPath, [tsc, '-p', 'tsconfig.build.json', '--outDir', stagedDist], {
      cwd: root,
      stdio: 'inherit',
    });
    copyRuntimeAssets(stagedDist);
    const components = audit(stagedDist);
    fs.cpSync(stagedDist, stagedExample, { recursive: true });
    replaceOutput(stagedDist, dist, path.join(staging, 'previous-dist'));
    replaceOutput(stagedExample, examplePackage, path.join(staging, 'previous-example'));
    console.info(`[maple-weapp] 构建完成：${components} 个组件，已同步展台。`);
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
}

if (watch) {
  let building = false;
  let pending = false;
  async function rebuild() {
    if (building) { pending = true; return; }
    building = true;
    try {
      do {
        pending = false;
        try { await build(); }
        catch (error) { console.error('[maple-weapp] 构建失败：', error.message); }
      } while (pending);
    } finally { building = false; }
  }

  let timer;
  fs.watch(src, { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(rebuild, 200);
  });
  await rebuild();
  console.info('[maple-weapp] 正在监听 src/ 变更。');
} else {
  await build();
}
