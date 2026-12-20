import { composeSpec } from './component-spec.mjs';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import test from 'node:test';
import ts from 'typescript';

function runtime(component) {
  let spec;
  let now = 0;
  let id = 0;
  const ticks = [];
  const timers = new Map();
  const context = {
    exports: {},
    Date: class extends Date { static now() { return now; } },
    Behavior: (value) => value,
    wx: { nextTick: (callback) => ticks.push(callback) },
    setTimeout(callback, delay) {
      const key = ++id;
      timers.set(key, { callback, time: now + delay });
      return key;
    },
    clearTimeout: (key) => timers.delete(key),
    require(name) {
      if (name.includes('super-component'))
        return {
          SuperComponent: (options) => {
            spec = options;
          },
        };
      if (name.includes('behaviors/transition')) {
        const nested = { ...context, exports: {} };
        vm.runInNewContext(ts.transpileModule(readFileSync(new URL('../../src/common/behaviors/transition.ts', import.meta.url), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText, nested);
        return nested.exports;
      }
      if (name.includes('selector-theme')) return { selectorThemeBehavior: {} };
      return { buildThemeVarsStyle: () => '' };
    },
  };
  const file = fileURLToPath(
    new URL(`../../src/${component}/index.ts`, import.meta.url),
  );
  vm.runInNewContext(
    ts.transpileModule(readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    context,
  );
  spec = composeSpec(spec);
  const instance = {
    data: {
      ...Object.fromEntries(
        Object.entries(spec.properties).map(([key, value]) => [
          key,
          value.value,
        ]),
      ),
      ...spec.data,
    },
    events: [],
    destroyed: false,
    setData(patch, callback) {
      assert.equal(this.destroyed, false, 'no writes after component detaches');
      const changed = Object.keys(patch).filter(
        (key) => this.data[key] !== patch[key],
      );
      Object.assign(this.data, patch);
      for (const key of changed) spec.observers?.[key]?.call(this, patch[key]);
      if (callback) ticks.push(callback);
    },
    $emit(name, detail) {
      this.events.push({ name, detail });
    },
    triggerEvent(name, detail) {
      this.events.push({ name, detail });
    },
    ...spec.methods,
  };
  function flushTicks() {
    while (ticks.length) ticks.shift()();
  }
  function advance(ms) {
    const until = now + ms;
    flushTicks();
    for (;;) {
      const next = [...timers]
        .filter(([, item]) => item.time <= until)
        .sort((a, b) => a[1].time - b[1].time)[0];
      if (!next) break;
      now = next[1].time;
      timers.delete(next[0]);
      next[1].callback();
      flushTicks();
    }
    now = until;
  }
  return {
    instance,
    spec,
    advance,
    timers,
    attach() {
      spec.lifetimes?.attached?.call(instance);
    },
    detach() {
      instance.destroyed = true;
      spec.lifetimes?.detached?.call(instance);
    },
    count: (name) =>
      instance.events.filter((event) => event.name === name).length,
  };
}

test('transition mounts, waits two frames, and settles each phase once', () => {
  const run = runtime('transition');
  const x = run.instance;
  run.attach();
  x.setData({ visible: true });
  assert.equal(x.data.inited, true);
  assert.equal(x.data.phaseClass, 'm-tr--fade-enter');
  run.advance(31);
  assert.equal(run.count('enter'), 0);
  run.advance(1);
  assert.equal(run.count('enter'), 1);
  x.onTransitionEnd({
    target: { id: 'child' },
    currentTarget: { id: 'm-tr-root' },
  });
  assert.equal(run.count('after-enter'), 0);
  x.onTransitionEnd();
  x.onTransitionEnd();
  assert.equal(run.count('after-enter'), 1);
  x.setData({ visible: false });
  assert.equal(x.data.display, true);
  run.advance(360);
  assert.equal(x.data.display, false);
  assert.equal(x.data.inited, true);
  assert.equal(run.count('after-leave'), 1);
  assert.equal(run.timers.size, 0);
});

test('rapid close/reopen invalidates queued frames and old completion timers', () => {
  const run = runtime('transition');
  const x = run.instance;
  run.attach();
  x.setData({ visible: true });
  x.setData({ visible: false });
  x.setData({ visible: true });
  run.advance(400);
  assert.equal(x.data.display, true);
  assert.equal(x.data.status, '');
  assert.equal(run.count('enter'), 1);
  assert.equal(run.count('after-enter'), 1);
  assert.equal(run.count('after-leave'), 0);
});

test('visibility changes inside lifecycle event handlers supersede the current phase', () => {
  for (const eventName of ['before-enter', 'enter', 'before-leave']) {
    const run = runtime('transition');
    const x = run.instance;
    run.attach();
    x.$emit = function (name, detail) {
      this.events.push({ name, detail });
      if (name === eventName)
        this.setData({ visible: name === 'before-leave' });
    };
    x.setData({ visible: true });
    run.advance(400);
    if (eventName === 'before-leave') {
      x.setData({ visible: false });
      run.advance(400);
      assert.equal(x.data.display, true);
      assert.equal(run.count('after-leave'), 0);
    } else {
      assert.equal(x.data.display, false);
      assert.equal(run.count('after-enter'), 0);
    }
    assert.equal(run.timers.size, 0);
  }
});

test('initial visibility, zero duration fallback and destroy-on-hide work', () => {
  const run = runtime('transition');
  const x = run.instance;
  x.setData({ visible: true, duration: 0, destroyOnHide: true });
  assert.equal(x.data.inited, false);
  run.attach();
  run.advance(152);
  assert.equal(run.count('after-enter'), 1);
  x.setData({ visible: false });
  run.advance(120);
  assert.equal(x.data.inited, false);
  assert.equal(run.count('after-leave'), 1);
});

test('detach cancels both pending nextTick callbacks and active timers', () => {
  for (const delay of [0, 32]) {
    const run = runtime('transition');
    run.attach();
    run.instance.setData({ visible: true });
    if (delay) run.advance(delay);
    run.detach();
    run.advance(1000);
    assert.equal(run.count('after-enter'), 0);
    assert.equal(run.timers.size, 0);
  }
});

test('popup retains its portal through exit and ignores stale after-leave after reopening', () => {
  const run = runtime('popup');
  const x = run.instance;
  run.attach();
  x.setData({ visible: true });
  assert.equal(x.data.realVisible, true);
  x.setData({ visible: false });
  assert.equal(x.data.realVisible, true);
  x.setData({ visible: true });
  x._finishLeave();
  assert.equal(x.data.realVisible, true);
  x.setData({ visible: false });
  x._finishLeave();
  assert.equal(x.data.realVisible, false);
  for (const [placement, expected] of [
    ['left', 'slide-left'],
    ['right', 'slide-right'],
    ['center', 'dialog-bounce'],
  ]) {
    x.setData({ placement });
    assert.equal(x.data.transitionName, expected);
  }
});

test('dialog resolves its existing Promise before unmounting after animation', async () => {
  const run = runtime('dialog');
  const x = run.instance;
  const result = x.open({ title: '确认' });
  assert.equal(x.data.realVisible, true);
  x.onConfirm();
  assert.equal(await result, true);
  assert.equal(x.data.innerVisible, false);
  assert.equal(x.data.realVisible, true);
  const next = x.open({});
  x.onAfterLeave();
  assert.equal(x.data.realVisible, true);
  x.close();
  assert.equal(await next, false);
  x.onAfterLeave();
  assert.equal(x.data.realVisible, false);
});

test('collapse measures, animates both ways, ignores nested events and restores auto', async () => {
  const run = runtime('collapse-item');
  const x = run.instance;
  x.$rect = async (selector) => ({
    height: selector.endsWith('__inner') ? 180 : x.data.expanded ? 180 : 0,
  });
  x.setExpanded(false);
  await x.updateExpanded(true);
  assert.equal(x.data.wrapperHeight, '0px');
  run.advance(20);
  assert.equal(x.data.wrapperHeight, '180px');
  x.onBodyTransitionEnd({
    target: { id: 'child' },
    currentTarget: { id: 'm-collapse-wrapper' },
  });
  assert.equal(x.data.animating, true);
  run.advance(360);
  assert.equal(x.data.wrapperHeight, 'auto');
  await x.updateExpanded(false);
  assert.equal(x.data.wrapperHeight, '180px');
  run.advance(20);
  assert.equal(x.data.wrapperHeight, '0px');
  run.advance(360);
  assert.equal(x.data.animating, false);
});

test('collapse rejects stale measurements and pending frames after detach', async () => {
  const run = runtime('collapse-item');
  const x = run.instance;
  const resolve = [];
  x.$rect = () => new Promise((done) => resolve.push(done));
  const first = x.updateExpanded(true);
  const second = x.updateExpanded(false, true);
  resolve.forEach((done) => done({ height: 180 }));
  await Promise.all([first, second]);
  assert.equal(x.data.expanded, false);
  assert.equal(x.data.wrapperHeight, '0px');
  x.$rect = async () => ({ height: 120 });
  await x.updateExpanded(true);
  run.detach();
  run.advance(1000);
  assert.equal(run.timers.size, 0);
});

test('native animation helpers make no setData calls and degrade safely', () => {
  const exports = {};
  const file = fileURLToPath(
    new URL('../../src/common/utils/animate.ts', import.meta.url),
  );
  vm.runInNewContext(
    ts.transpileModule(readFileSync(file, 'utf8'), {
      compilerOptions: { module: ts.ModuleKind.CommonJS },
    }).outputText,
    { exports },
  );
  const cleared = [];
  const context = {
    animate(selector, frames, duration, done) {
      assert.equal(frames[0].offset, 0);
      assert.equal(frames.at(-1).offset, 1);
      assert(duration > 0);
      done();
    },
    clearAnimation: (selector) => cleared.push(selector),
    setData() {
      assert.fail('animation helper must stay on the rendering layer');
    },
  };
  exports.animateShake(context, '.field');
  exports.animatePulse(context, '.badge');
  exports.animateShake({}, '.unsupported');
  assert.deepEqual(cleared, ['.field', '.badge']);
});


test('transition phase durations preserve duration alias and reject early stale native events', () => {
  const run = runtime('transition'), x = run.instance;
  x.data.enterDuration = 280; x.data.leaveDuration = 220;
  run.attach(); x.setData({ visible: true }); run.advance(32);
  assert.equal(x.data.motionDuration, 280);
  x.setData({ visible: false });
  const event = { target: { id: 'm-tr-root' }, currentTarget: { id: 'm-tr-root' } };
  x.onTransitionEnd(event); assert.equal(x.data.display, true);
  run.advance(219); assert.equal(x.data.display, true);
  run.advance(1); x.onTransitionEnd(event);
  assert.equal(x.data.display, false); assert.equal(run.count('after-leave'), 1);
});
