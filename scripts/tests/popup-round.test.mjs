import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";
import { composeSpec } from "./component-spec.mjs";

function runtime(component, initial = {}) {
  let spec,
    now = 0,
    id = 0,
    destroyed = false;
  const timers = new Map(),
    ticks = [],
    cache = new Map(),
    events = [];
  const root = path.resolve("src");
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
        Behavior: (value) => value,
        Date: class extends Date {
          static now() {
            return now;
          }
        },
        wx: { nextTick: (callback) => ticks.push(callback) },
        setTimeout(callback, delay) {
          timers.set(++id, { callback, at: now + delay });
          return id;
        },
        clearTimeout: (key) => timers.delete(key),
        require(name) {
          if (name.endsWith("super-component"))
            return {
              SuperComponent: (value) => {
                spec = composeSpec(value);
              },
            };
          if (name.endsWith("utils/system"))
            return { getNavMetrics: () => ({ totalHeight: 88 }) };
          return load(path.resolve(path.dirname(file), `${name}.ts`));
        },
      },
    );
    return exports;
  }
  load(path.join(root, component, "index.ts"));
  const x = {
    data: {
      ...Object.fromEntries(
        Object.entries(spec.properties).map(([key, value]) => [
          key,
          value.value,
        ]),
      ),
      ...spec.data,
      ...initial,
    },
    ...spec.methods,
    setData(patch, callback) {
      assert.equal(destroyed, false, "no write after detach");
      const changed = Object.keys(patch).filter(
        (key) => this.data[key] !== patch[key],
      );
      Object.assign(this.data, patch);
      for (const [expression, observer] of Object.entries(spec.observers)) {
        const keys = expression.split(",").map((key) => key.trim());
        if (keys.some((key) => changed.includes(key)))
          observer.apply(
            this,
            keys.map((key) => this.data[key]),
          );
      }
      if (callback) ticks.push(callback);
    },
    triggerEvent(name, detail) {
      events.push({ name, detail });
    },
    $emit(name, detail) {
      this.triggerEvent(name, detail);
    },
  };
  function flush() {
    while (ticks.length) ticks.shift()();
  }
  function advance(ms) {
    const end = now + ms;
    flush();
    for (;;) {
      const entry = [...timers]
        .filter(([, timer]) => timer.at <= end)
        .sort((a, b) => a[1].at - b[1].at)[0];
      if (!entry) break;
      now = entry[1].at;
      timers.delete(entry[0]);
      entry[1].callback();
      flush();
    }
    now = end;
  }
  // Initial property observers run before attached in the native runtime.
  for (const [expression, observer] of Object.entries(spec.observers))
    observer.apply(
      x,
      expression.split(",").map((key) => x.data[key.trim()]),
    );
  spec.lifetimes.attached.call(x);
  return {
    x,
    advance,
    timers,
    events,
    flush,
    detach() {
      spec.lifetimes.detached.call(x);
      destroyed = true;
    },
    count: (name) => events.filter((event) => event.name === name).length,
    theme: () => load(path.join(root, "common/utils/theme-context.ts")),
  };
}
const end = (x, target = "motion") =>
  x.onTransitionEnd({
    target: { id: target },
    currentTarget: { id: "motion" },
  });

test("popup mounts quietly, waits 32ms, deduplicates root events and retains the whole exit", () => {
  const r = runtime("popup"),
    { x } = r;
  assert.equal(x.data.realVisible, false);
  assert.equal(r.events.length, 0);
  x.setData({ visible: true });
  r.advance(31);
  assert.equal(x.data.transitionStatus, "entering");
  assert.equal(x.data.transitionActive, false);
  r.advance(1);
  assert.equal(r.count("enter"), 1);
  r.advance(280);
  end(x, "child");
  assert.equal(r.count("after-enter"), 0);
  end(x);
  end(x);
  assert.equal(r.count("after-enter"), 1);
  x.setData({ visible: false });
  end(x);
  assert.equal(x.data.realVisible, true);
  r.advance(219);
  assert.equal(x.data.realVisible, true);
  r.advance(1);
  end(x);
  end(x);
  r.flush();
  assert.equal(x.data.transitionStatus, "idle");
  assert.equal(r.count("after-leave"), 1);
  assert.equal(r.timers.size, 0);
  r.detach();
});

test("popup reversal rejects stale events and queued callbacks, missing end falls back after duration + 120", () => {
  const r = runtime("popup", { visible: true }),
    { x } = r;
  r.advance(32);
  x.setData({ visible: false });
  r.advance(100);
  x.setData({ visible: true });
  r.flush();
  r.advance(120);
  end(x);
  assert.equal(r.count("after-enter"), 0);
  assert.equal(r.count("after-leave"), 0);
  r.advance(280);
  assert.equal(r.count("after-enter"), 1);
  x.setData({ visible: false });
  r.advance(339);
  assert.equal(x.data.realVisible, true);
  r.advance(1);
  assert.equal(x.data.realVisible, false);
  assert.equal(r.count("after-leave"), 1);
  x.setData({ visible: true });
  x.setData({ visible: false });
  x.setData({ visible: true });
  r.flush();
  assert.equal(x.data.transitionActive, false);
  r.advance(31);
  assert.equal(x.data.transitionActive, false);
  r.advance(401);
  assert.equal(x.data.realVisible, true);
  assert.equal(x.data.transitionActive, true);
  r.detach();
  assert.equal(r.timers.size, 0);
  r.advance(1000);
});

test("popup pending mount callbacks cannot write after detach and portal follows theme unless explicit", () => {
  const r = runtime("popup"),
    { x } = r;
  r.theme().updatePortalTheme({
    theme: "dark",
    varsStyle: "--m-primary-color:red;",
  });
  assert.equal(x.data.portalTheme, "dark");
  assert.match(x.data.portalVars, /red/);
  x.setData({ theme: "light", themeVars: "--m-primary-color:blue;" });
  assert.equal(x.data.portalTheme, "light");
  assert.match(x.data.portalVars, /blue/);
  x.setData({ visible: true });
  r.detach();
  r.advance(1000);
  r.theme().updatePortalTheme({ theme: "light", varsStyle: "" });
});

test("overlay keeps duration API including zero, complete exit and theme subscription cleanup", () => {
  const r = runtime("overlay", { duration: 0, visible: true }),
    { x } = r;
  assert.equal(x.data.resolvedEnterDuration, 0);
  r.advance(32);
  end(x);
  x.setData({ visible: false });
  r.flush();
  end(x);
  r.flush();
  assert.equal(x.data.realVisible, false);
  assert.equal(r.count("after-leave"), 1);
  r.detach();
});

test("notify replacement invalidates automatic hide, reopening preserves content and close fires only after exit", () => {
  const r = runtime("notify"),
    { x } = r;
  x.show({ message: "first", duration: 40 });
  r.advance(32);
  r.advance(8);
  assert.equal(x.data.transitionStatus, "leaving");
  assert.equal(r.count("close"), 0);
  x.show({ message: "replacement", type: "success", duration: 0 });
  r.advance(500);
  assert.equal(x.data.visible, true);
  assert.equal(x.data.innerMessage, "replacement");
  assert.equal(r.count("close"), 0);
  x.hide();
  r.advance(220);
  end(x);
  end(x);
  r.flush();
  assert.equal(r.count("close"), 1);
  assert.equal(x.data.realVisible, false);
  x.show({ message: "last", duration: 10 });
  r.detach();
  r.advance(1000);
  assert.equal(r.timers.size, 0);
  assert.equal(r.count("close"), 1);
});
