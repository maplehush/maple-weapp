import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

function runtime(component, overrides = {}) {
  let spec;
  let serial = 0;
  let snapshot = { theme: 'light', varsStyle: '' };
  let listener;
  let unsubscribed = false;
  const timers = new Map();
  const events = [];
  const calls = [];
  const source = readFileSync(
    new URL(`../../src/${component}`, import.meta.url),
    'utf8',
  );
  const context = {
    exports: {},
    setTimeout(fn) {
      const id = ++serial;
      timers.set(id, fn);
      return id;
    },
    clearTimeout(id) {
      timers.delete(id);
    },
    wx: {
      pageScrollTo: (options) => calls.push(options),
      previewImage: (options) => calls.push(options),
      nextTick: (callback) => callback(),
    },
    require(name) {
      if (name.includes('super-component'))
        return {
          SuperComponent: (options) => {
            spec = options;
          },
        };
      if (name.includes('system'))
        return { getNavMetrics: () => ({ totalHeight: 88 }) };
      if (name.includes('theme-context'))
        return {
          getPortalTheme: () => snapshot,
          subscribePortalTheme: (fn) => {
            listener = fn;
            return () => {
              unsubscribed = true;
            };
          },
        };
      return overrides;
    },
  };
  vm.runInNewContext(
    ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    context,
  );
  const instance = spec
    ? {
        data: {
          ...Object.fromEntries(
            Object.entries(spec.properties || {}).map(([key, prop]) => [
              key,
              prop.value,
            ]),
          ),
          ...spec.data,
        },
        ...spec.methods,
        setData(patch) {
          Object.assign(this.data, patch);
        },
        $emit: (name) => events.push(name),
        triggerEvent: (name) => events.push(name),
      }
    : undefined;
  return {
    spec,
    instance,
    events,
    calls,
    timers,
    exports: context.exports,
    tick() {
      const pending = [...timers.values()];
      timers.clear();
      pending.forEach((fn) => fn());
    },
    setTheme(theme) {
      snapshot = { theme, varsStyle: '--test: 1;' };
      listener(snapshot);
    },
    get unsubscribed() {
      return unsubscribed;
    },
  };
}

test('toast resolves options and updates automatic surfaces with theme changes', () => {
  const r = runtime('toast/index.ts');
  const toast = r.instance;
  r.spec.lifetimes.attached.call(toast);
  toast.show({ message: 'legacy', type: 'success' });
  assert.equal(toast.data.title, 'legacy');
  assert.equal(toast.data.iconName, 'circle-check');
  assert.equal(toast.data.topOffset, 100);
  r.setTheme('dark');
  assert.equal(toast.data.resolvedSurface, 'dark');
  toast.show({ title: 'center', position: 'center', icon: '', duration: 0 });
  assert.equal(toast.data.resolvedDirection, 'row');
  assert.equal(r.timers.size, 0);
  toast.show({ title: 'light', position: 'center', surface: 'light' });
  r.setTheme('light');
  assert.equal(toast.data.resolvedSurface, 'light');
});

test('toast replacement, immediate hide and detach clear all timers and retain the active portal', () => {
  const r = runtime('toast/index.ts');
  const toast = r.instance;
  r.spec.lifetimes.attached.call(toast);
  toast.show({ title: 'first' });
  toast.hide();
  toast.show({ title: 'second', duration: 0 });
  toast.onAfterLeave();
  r.tick();
  assert.equal(toast.data.realVisible, true);
  assert.equal(toast.data.visible, true);
  toast.hide();
  r.tick();
  assert.equal(toast.data.realVisible, false);
  toast.show({ title: 'third' });
  r.spec.lifetimes.detached.call(toast);
  assert.equal(r.timers.size, 0);
  assert.equal(r.unsubscribed, true);
  toast.show({ title: 'detached' });
  assert.equal(toast.data.title, 'third');
});

test('toast facade supports title/theme and message/type and loading overrides', () => {
  const shown = [];
  const instance = { show: (options) => shown.push(options), hide() {} };
  const r = runtime('toast/toast.ts', { getComponentInstance: () => instance });
  r.exports.Toast.show({ message: 'legacy', type: 'error' });
  assert.equal(shown.at(-1).theme, 'error');
  r.exports.Toast.loading('working');
  assert.equal(shown.at(-1).position, 'center');
  assert.equal(shown.at(-1).forbidClick, true);
  assert.equal(shown.at(-1).duration, 0);
  r.exports.Toast.loading({
    title: 'custom',
    forbidClick: false,
    duration: 1200,
  });
  assert.equal(shown.at(-1).forbidClick, false);
  assert.equal(shown.at(-1).duration, 1200);
});

test('back top respects explicit visibility and local scroll ownership', () => {
  const r = runtime('back-top/index.ts');
  const back = r.instance;
  back.data.scrollTop = 300;
  r.spec.observers['visible, scrollTop, visibilityHeight'].call(back);
  assert.equal(back.data.resolvedVisible, true);
  back.data.fixed = false;
  back.onTap();
  assert.equal(r.calls.length, 0);
  assert.deepEqual(r.events, ['click', 'to-top']);
  back.data.fixed = true;
  back.onTap();
  assert.equal(r.calls.length, 1);
  back.data.visible = false;
  r.spec.observers['visible, scrollTop, visibilityHeight'].call(back);
  assert.equal(back.data.resolvedVisible, false);
});

test('empty presets preserve explicit empty strings and update when preset changes', () => {
  const r = runtime('empty/index.ts');
  const empty = r.instance;
  const sync = () =>
    r.spec.observers['preset, icon, title, description'].call(empty);
  empty.data.preset = 'search';
  sync();
  assert.equal(empty.data.resolvedIcon, 'search');
  empty.data.title = '';
  empty.data.preset = 'network';
  sync();
  assert.equal(empty.data.resolvedTitle, '');
  assert.equal(empty.data.resolvedIcon, 'wifi-off');
  empty.data.title = null;
  sync();
  assert.equal(empty.data.resolvedTitle, '网络连接异常');
});

test('skeleton preserves row bounds including zero and fractional input', () => {
  const r = runtime('skeleton/index.ts');
  for (const [input, expected] of [
    [0, 0],
    [-1, 0],
    [2.9, 2],
    [100, 20],
    [NaN, 3],
  ]) {
    r.spec.observers.rows.call(r.instance, input);
    assert.equal(r.instance.data.rowList.length, expected);
  }
});

test('navbar safe area changes its placeholder height and ignores detached measurements', async () => {
  const r = runtime('navbar/index.ts');
  const nav = r.instance;
  nav.triggerEvent = () => {};
  nav.$rect = async () => ({ height: 44 });
  r.spec.lifetimes.attached.call(nav);
  assert.equal(nav.data.totalHeight, 64);
  nav.data.safeAreaInsetTop = false;
  r.spec.observers.safeAreaInsetTop.call(nav);
  assert.equal(nav.data.totalHeight, 44);
  await nav.measureHeight();
  await Promise.resolve();
  assert.equal(nav.data.totalHeight, 44);
  r.spec.lifetimes.detached.call(nav);
  nav.$rect = async () => ({ height: 120 });
  await nav.measureHeight();
  await Promise.resolve();
  assert.equal(nav.data.totalHeight, 44);
});

test('image previews only successfully loaded images and preserves the input gallery', () => {
  const r = runtime('image/index.ts', {
    addUnit: (value) => String(value ?? ''),
  });
  const image = r.instance;
  const previews = [];
  // Capture the platform call in this runtime.
  image.data.src = '/a.png';
  image.data.preview = true;
  image.onTap();
  assert.equal(r.events.at(-1), 'click');
  assert.equal(r.calls.length, 0);
  image.onLoad({ detail: { width: 100, height: 80 } });
  image.data.previewUrls = ['/b.png'];
  image.onTap();
  previews.push(...r.calls);
  assert.equal(previews.length, 1);
  assert.equal(previews[0].current, '/a.png');
  assert.equal(Array.from(previews[0].urls).join(','), '/a.png,/b.png');
  assert.equal(image.data.previewUrls.join(','), '/b.png');
  image.onError({ detail: { errMsg: 'failed' } });
  image.onTap();
  assert.equal(r.calls.length, 1);
  image.data.src = '/b.png';
  r.spec.observers.src.call(image);
  assert.equal(image.data.loaded, false);
  assert.equal(image.data.failed, false);
});

test('image sizing and loading/error options retain their defaults', () => {
  const r = runtime('image/index.ts', {
    addUnit: (value) => (typeof value === 'number' ? `${value}rpx` : value),
  });
  assert.equal(r.instance.data.showLoading, true);
  assert.equal(r.instance.data.showError, true);
  assert.equal(r.instance.data.preview, false);
  r.spec.observers.width.call(r.instance, 120);
  r.spec.observers.height.call(r.instance, '100%');
  assert.equal(r.instance.data.computedWidth, '120rpx');
  assert.equal(r.instance.data.computedHeight, '100%');
});
