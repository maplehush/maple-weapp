import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";
import { composeSpec } from "./component-spec.mjs";
function runtime(component) {
  let spec,
    now = 0;
  const events = [],
    patches = [],
    scrolls = [],
    vibrations = [],
    cache = new Map();
  const wx = {
    nextTick: (fn) => fn(),
    pageScrollTo: (options) => scrolls.push(options),
    vibrateShort: (options) => vibrations.push(options),
    getWindowInfo: () => ({ statusBarHeight: 20, windowWidth: 375 }),
  };
  function load(file) {
    if (cache.has(file)) return cache.get(file);
    const exports = {};
    cache.set(file, exports);
    vm.runInNewContext(
      ts.transpileModule(readFileSync(file, "utf8"), {
        compilerOptions: {
          module: ts.ModuleKind.CommonJS,
          target: ts.ScriptTarget.ES2020,
        },
      }).outputText,
      {
        exports,
        wx,
        getCurrentPages: () => [],
        Behavior: (value) => value,
        Date: class extends Date {
          static now() {
            return now;
          }
        },
        setTimeout,
        clearTimeout,
        require(name) {
          if (name.endsWith("super-component"))
            return {
              SuperComponent: (value) => {
                spec = composeSpec(value);
              },
            };
          return load(path.resolve(path.dirname(file), name + ".ts"));
        },
      },
    );
    return exports;
  }
  load(path.resolve("src", component, "index.ts"));
  const x = {
    data: {
      ...Object.fromEntries(
        Object.entries(spec.properties).map(([key, value]) => [
          key,
          value.value,
        ]),
      ),
      ...spec.data,
    },
    ...spec.methods,
    setData(patch, callback) {
      patches.push(patch);
      Object.assign(this.data, patch);
      callback?.();
    },
    triggerEvent(name, detail, options) {
      events.push({ name, detail, options });
    },
    $emit(name, detail, options) {
      this.triggerEvent(name, detail, options);
    },
    getRelationNodes: () => [],
  };
  return {
    x,
    spec,
    wx,
    patches,
    scrolls,
    vibrations,
    events,
    at: (value) => {
      now = value;
    },
  };
}

test("navbar double taps use no data writes, accept timestamp zero and pair taps within 300ms", () => {
  const r = runtime("navbar"),
    { x } = r;
  r.spec.lifetimes.attached.call(x);
  r.patches.length = 0;
  r.events.length = 0;
  x.onBarTap();
  assert.equal(r.events.length, 0);
  r.at(300);
  x.onBarTap();
  assert.equal(r.events.length, 1);
  assert.equal(r.events[0].detail.trigger, "double");
  assert.equal(r.events[0].options.bubbles, true);
  assert.equal(r.events[0].options.composed, true);
  assert.equal(r.scrolls[0].duration, 280);
  assert.equal(r.vibrations.length, 1);
  x.onBarTap();
  assert.equal(r.events.length, 1);
  r.at(601);
  x.onBarTap();
  assert.equal(r.events.length, 1);
  r.at(602);
  x.onBarTap();
  assert.equal(r.events.length, 2);
  assert.equal(r.patches.length, 0);
  r.spec.lifetimes.detached.call(x);
  x.onBarTap();
  assert.equal(r.events.length, 2);
});

test("navbar mode changes clear pending pairs and manual scroll mode survives haptics failure", () => {
  const r = runtime("navbar"),
    { x } = r;
  x.onBarTap();
  x.data.backTopTrigger = "none";
  r.spec.observers.backTopTrigger.call(x);
  x.onBarTap();
  x.data.backTopTrigger = "double";
  r.spec.observers.backTopTrigger.call(x);
  r.at(10);
  x.onBarTap();
  assert.equal(r.events.length, 0);
  x.data.backTopTrigger = "single";
  x.data.autoBackTop = false;
  r.wx.vibrateShort = () => {
    throw Error("unsupported");
  };
  x.onBarTap();
  assert.equal(r.events.length, 1);
  assert.equal(r.scrolls.length, 0);
  x.data.haptics = false;
  x.data.autoBackTop = true;
  x.onBarTap();
  assert.equal(r.scrolls.length, 1);
  assert.equal(r.events[1].detail.trigger, "single");
});

test("navbar isolates side actions and leaves the status area untargeted; scroll list forwards native back-to-top", () => {
  const nav = readFileSync("src/navbar/index.wxml", "utf8");
  assert.match(nav, /class="m-navbar__inner"\s+bindtap="onBarTap"/);
  for (const side of ["left", "right"])
    assert.match(nav, new RegExp(`class="m-navbar__${side}" catchtap="noop"`));
  assert.equal((nav.match(/bindtap="onBarTap"/g) ?? []).length, 1);
  const list = readFileSync("src/paging-list/index.wxml", "utf8");
  assert.match(list, /enable-back-to-top="{{enableBackToTop}}"/);
  assert.match(list, /bind:back-top="onHeaderBackTop"/);
  const example = readFileSync("example/pages/paging-list/shared.wxml", "utf8");
  assert.match(example, /enable-back-to-top="{{activeTab === index}}"/);
  assert.match(example, /bind:back-top="onNavBackTop"/);
});

test("header gesture delegates to the existing scroll method and its enhanced/fallback/page paths", () => {
  const r = runtime("paging-list"),
    { x } = r;
  r.spec.lifetimes.attached.call(x);
  assert.equal(x.data.enableBackToTop, true);
  x.onHeaderBackTop();
  const first = x.data.fallbackScrollTop;
  x.onHeaderBackTop();
  assert.notEqual(x.data.fallbackScrollTop, first);
  assert.equal(x.data.fallbackAnimated, true);
  x.data.mode = "page";
  x.onHeaderBackTop();
  assert.equal(r.scrolls.length, 1);
  assert.equal(r.scrolls[0].duration, 280);
  r.spec.lifetimes.detached.call(x);
  const count = r.patches.length;
  x.onHeaderBackTop();
  assert.equal(r.patches.length, count);
  assert.equal(r.scrolls.length, 1);
});

test("tabbar reclick includes the actual index and keeps controlled state/change behavior", () => {
  const r = runtime("tabbar"),
    { x } = r;
  const children = [
    { data: { value: "legacy", name: "home" } },
    { data: { value: "user" } },
  ];
  x.getRelationNodes = () => children;
  x.data.value = "home";
  x.data._innerValue = "home";
  x.onChildTap("home");
  assert.equal(r.events[0].name, "reclick");
  assert.equal(r.events[0].detail.index, 0);
  assert.equal(r.patches.length, 0);
  x.onChildTap("user", 1);
  assert.equal(r.events[1].name, "change");
  assert.equal(r.events[1].detail.index, 1);
  assert.equal(x.data._innerValue, "home");
  x.data.value = null;
  x.onChildTap("user", 1);
  assert.equal(x.data._innerValue, "user");
  x.onChildTap("user", 1);
  assert.equal(r.events.at(-1).name, "reclick");
});

test("tabbar items pass relation index, retain name aliases and reject disabled taps", () => {
  const r = runtime("tabbar-item"),
    { x } = r,
    calls = [];
  const parent = {
    getRelationNodes: () => [{}, x],
    onChildTap: (...args) => calls.push(args),
  };
  x.getRelationNodes = () => [parent];
  x.data.value = "old";
  x.data.name = "home";
  x.onTap();
  assert.deepEqual(calls[0], ["home", 1]);
  x.data.disabled = true;
  x.onTap();
  assert.equal(calls.length, 1);
});
