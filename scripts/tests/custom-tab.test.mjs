import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";
function appRuntime() {
  const cache = new Map(),
    pages = [],
    requests = [],
    writes = [],
    componentSpecs = [],
    pageSpecs = [],
    scrolls = [];
  let stored = { mode: "dark", primaryKey: "sakura" },
    failNext = false;
  const wx = {
    getStorageSync: () => stored,
    setStorageSync: (_key, value) => {
      stored = value;
      writes.push(value);
    },
    pageScrollTo(options) {
      scrolls.push(options);
    },
    setNavigationBarColor() {},
    setBackgroundColor() {},
    switchTab(options) {
      requests.push(options.url);
      if (failNext) {
        failNext = false;
        options.fail?.();
      } else {
        pages.splice(0, pages.length, { route: options.url.slice(1) });
        options.success?.();
      }
      options.complete?.();
    },
  };
  function load(file) {
    file = path.resolve(file);
    if (cache.has(file)) return cache.get(file);
    const exports = {};
    cache.set(file, exports);
    const context = {
      exports,
      wx,
      getCurrentPages: () => pages,
      Component: (spec) => componentSpecs.push(spec),
      Page: (spec) => pageSpecs.push(spec),
      require(name) {
        if (name === "maple-weapp") return { Toast: { info() {} } };
        return load(path.resolve(path.dirname(file), name + ".ts"));
      },
      setTimeout,
      clearTimeout,
    };
    vm.runInNewContext(
      ts.transpileModule(readFileSync(file, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2020,
        },
      }).outputText,
      context,
    );
    return exports;
  }
  function instance(spec) {
    const patches = [];
    const owner = {
      data: structuredClone(spec.data),
      ...spec.methods,
      ...spec,
      setData(patch) {
        patches.push(patch);
        Object.assign(this.data, patch);
      },
    };
    owner.data = structuredClone(spec.data);
    return { owner, patches };
  }
  return {
    load,
    instance,
    pages,
    requests,
    scrolls,
    writes,
    componentSpecs,
    pageSpecs,
    fail: () => (failNext = true),
  };
}
test("custom native tabs initialize cached theme and switch routes with controlled string values and failure rollback", () => {
  const r = appRuntime();
  r.pages.push({ route: "pages/index/index" });
  r.load("example/custom-tab-bar/index.ts");
  const spec = r.componentSpecs[0],
    { owner: tab, patches } = r.instance(spec);
  Object.assign(tab, spec.methods);
  assert.equal(tab.data.theme, "dark");
  assert.equal(tab.data.primaryKey, "sakura");
  assert.equal(tab.data.themeVars["--m-primary-color"], "#FB7185");
  spec.lifetimes.attached.call(tab);
  tab.onChange({ detail: { value: "1" } });
  assert.equal(r.requests[0], "/pages/mine/index");
  assert.equal(tab.data.active, "1");
  tab.onChange({ detail: { value: 1 } });
  tab.onChange({ detail: { value: 88 } });
  assert.equal(r.requests.length, 1);
  r.fail();
  tab.onChange({ detail: { value: "0" } });
  assert.equal(tab.data.active, "1");
  spec.lifetimes.detached.call(tab);
  const count = patches.length;
  r.load("example/utils/theme.ts").setPreviewTheme({ mode: "light" });
  assert.equal(patches.length, count);
});
test("tab pages receive theme changes while retained and repeated onShow causes no full-page setData", () => {
  const r = appRuntime();
  r.pages.push({ route: "pages/index/index" });
  r.load("example/pages/index/index.ts");
  r.load("example/pages/mine/index.ts");
  const a = r.instance(r.pageSpecs[0]),
    b = r.instance(r.pageSpecs[1]);
  const bar = {
    data: { active: "0" },
    setData(p) {
      Object.assign(this.data, p);
    },
  };
  a.owner.getTabBar = () => bar;
  b.owner.getTabBar = () => bar;
  r.pageSpecs[0].onLoad.call(a.owner);
  r.pageSpecs[1].onLoad.call(b.owner);
  r.pageSpecs[0].onShow.call(a.owner);
  r.pageSpecs[0].onShow.call(a.owner);
  assert.equal(a.patches.length, 0);
  r.pageSpecs[1].onToggleDark.call(b.owner, { detail: { value: false } });
  assert.equal(a.owner.data.theme, "light");
  assert.equal(b.owner.data.theme, "light");
  assert.equal(a.patches.length, 1);
  assert.equal(b.patches.length, 1);
  r.pageSpecs[1].onShow.call(b.owner);
  assert.equal(bar.data.active, "1");
  assert.equal(b.patches.length, 1);
  r.pageSpecs[1].onToggleDark.call(b.owner, { detail: { value: false } });
  assert.equal(b.patches.length, 1);
  assert.equal(r.writes.length, 1);
  r.pageSpecs[0].onUnload.call(a.owner);
  r.pageSpecs[1].onSelectPrimary.call(b.owner, {
    currentTarget: { dataset: { key: "emerald" } },
  });
  assert.equal(a.patches.length, 1);
  assert.equal(b.owner.data.primaryKey, "emerald");
  r.pageSpecs[1].onUnload.call(b.owner);
});

test("custom tab reclick delegates to the current page or falls back to page scroll, with detach protection", () => {
  const r = appRuntime();
  r.pages.push({ route: "pages/index/index" });
  r.load("example/custom-tab-bar/index.ts");
  const spec = r.componentSpecs[0],
    { owner: tab } = r.instance(spec);
  spec.lifetimes.attached.call(tab);
  tab.onReclick();
  assert.equal(r.scrolls.length, 1);
  let calls = 0;
  r.pages[0].onTabReclick = () => calls++;
  tab.onReclick();
  assert.equal(calls, 1);
  assert.equal(r.scrolls.length, 1);
  tab.data.active = "1";
  tab.onReclick();
  assert.equal(calls, 1);
  spec.lifetimes.detached.call(tab);
  tab.onReclick();
  assert.equal(calls, 1);
});

test("external list nav selects only the current embedded list and the main viewport list", () => {
  for (const scene of ["embedded", "header-offset"]) {
    const r = appRuntime();
    r.load("example/pages/paging-list/shared.ts").registerPagingListPage(scene);
    const spec = r.pageSpecs[0],
      { owner } = r.instance(spec),
      selected = [],
      scrolls = [];
    owner.data.activeTab = 1;
    owner.selectComponent = (selector) => {
      selected.push(selector);
      return { scrollToTop: (animated) => scrolls.push(animated) };
    };
    spec.onNavBackTop.call(owner);
    assert.deepEqual(selected, [
      scene === "embedded" ? "#embedded-list-1" : "#main-list",
    ]);
    assert.deepEqual(scrolls, [true]);
  }
});

test("custom tab theme stylesheet resolves entirely inside the mini program root without page selectors", async () => {
  const sass = await import("sass");
  const { mkdtempSync, mkdirSync, writeFileSync, cpSync, rmSync } =
    await import("node:fs");
  const { tmpdir } = await import("node:os");
  const output = mkdtempSync(path.join(tmpdir(), "maple-tab-style-"));
  try {
    // Isolated project root models the file boundary used by the DevTools compiler.
    mkdirSync(path.join(output, "custom-tab-bar"));
    mkdirSync(path.join(output, "miniprogram_npm/maple-weapp/styles"), {
      recursive: true,
    });
    const theme = sass.compile("src/styles/theme.scss").css;
    writeFileSync(
      path.join(output, "miniprogram_npm/maple-weapp/styles/theme.wxss"),
      theme,
    );
    cpSync(
      "example/custom-tab-bar/index.wxss",
      path.join(output, "custom-tab-bar/index.wxss"),
    );
    const css = readFileSync(
      path.join(output, "custom-tab-bar/index.wxss"),
      "utf8",
    );
    const imported = /@import\s+["']([^"']+)["']/.exec(css)?.[1];
    assert.ok(imported, "compiled style retains its local WXSS import");
    assert.equal(
      readFileSync(path.resolve(output, "custom-tab-bar", imported), "utf8"),
      theme,
    );
    assert.match(theme, /\.m-theme-light/);
    assert.match(theme, /\.m-theme-dark/);
    assert.match(theme, /--m-text-primary/);
    assert.doesNotMatch(theme, /(?:^|\n)page\b/);
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
