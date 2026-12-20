import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

function runtime(path, wx = {}) {
  let spec;
  let now = 0;
  let serial = 0;
  const timers = new Map();
  const events = [];
  const context = {
    exports: {},
    wx,
    Behavior: (value) => {
      spec = value;
      return value;
    },
    Date: { now: () => now },
    setTimeout: (fn, delay) => {
      const id = ++serial;
      timers.set(id, { fn, time: now + delay });
      return id;
    },
    clearTimeout: (id) => timers.delete(id),
    setInterval: (fn, delay) => {
      const id = ++serial;
      timers.set(id, { fn, time: now + delay, interval: delay });
      return id;
    },
    clearInterval: (id) => timers.delete(id),
    require: (name) =>
      name.includes("super-component")
        ? {
            SuperComponent: (value) => {
              spec = value;
            },
          }
        : {
            controlledBehavior: {},
            cursorColorBehavior: {},
            optimisticFocusBehavior: {},
          },
  };
  const source = readFileSync(
    new URL(`../../src/${path}`, import.meta.url),
    "utf8",
  );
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
        triggerEvent(name, detail) {
          events.push({ name, detail });
        },
        $emit(name, detail) {
          events.push({ name, detail });
        },
        _triggerChange(value) {
          events.push({ name: "change", value });
        },
      }
    : null;
  return {
    spec,
    instance,
    exports: context.exports,
    timers,
    events,
    advance(ms) {
      const until = now + ms;
      for (;;) {
        const next = [...timers]
          .filter(([, timer]) => timer.time <= until)
          .sort((a, b) => a[1].time - b[1].time)[0];
        if (!next) break;
        const [id, timer] = next;
        now = Math.max(now, timer.time);
        if (timer.interval) timer.time = now + timer.interval;
        else timers.delete(id);
        timer.fn();
      }
      now = until;
    },
    jump(ms) {
      now += ms;
    },
  };
}

test("countdown uses 59 seconds, corrects delayed ticks and cleans up on stop", () => {
  const r = runtime("common/utils/countdown.ts");
  const ticks = [];
  let finished = 0;
  const counter = r.exports.createCountdown({
    onTick: (n) => ticks.push(n),
    onFinish: () => finished++,
  });
  counter.start();
  assert.equal(ticks.at(-1), 59);
  r.jump(58000);
  r.advance(0);
  assert.equal(ticks.at(-1), 1);
  r.advance(1000);
  assert.equal(ticks.at(-1), 0);
  assert.equal(finished, 1);
  assert.equal(counter.isRunning(), false);
  counter.start(2);
  counter.stop();
  r.advance(3000);
  assert.equal(finished, 1);
  assert.equal(r.timers.size, 0);
});

test("countdown survives stop/restart inside callbacks without duplicate finish", () => {
  const r = runtime("common/utils/countdown.ts");
  let finished = 0;
  let counter;
  counter = r.exports.createCountdown({
    onTick: (n) => {
      if (n === 0) counter.start(3);
    },
    onFinish: () => finished++,
  });
  counter.start(1);
  r.advance(1000);
  assert.equal(counter.isRunning(), true);
  assert.equal(r.timers.size, 1);
  assert.equal(finished, 0);
  counter.stop();
});

test("optimistic focus confirms native focus and cancels timeout on detach", () => {
  const r = runtime("common/behaviors/optimistic-focus.ts");
  const input = r.instance;
  r.spec.lifetimes.attached.call(input);
  input.onControlTap();
  assert.equal(input.data.focused, true);
  r.advance(799);
  assert.equal(input.data.focused, true);
  r.advance(1);
  assert.equal(input.data.focused, false);
  input.onControlTap();
  r.advance(500);
  assert.equal(input.data.focused, true);
  input.onFocus({ detail: {} });
  r.advance(800);
  assert.equal(input.data.focused, true);
  input.onBlur({ detail: {} });
  input.onControlTap();
  r.spec.lifetimes.detached.call(input);
  assert.equal(r.timers.size, 0);
});

test("textarea grows, locks at max rows and unlocks after deletion", () => {
  const r = runtime("textarea/index.ts");
  const textarea = r.instance;
  assert.equal(textarea.data.autoHeight, true);
  textarea.data.maxRows = 4;
  textarea.onLineChange({ detail: { lineCount: 7 } });
  assert.equal(textarea.data.lockedHeight, "176rpx");
  assert.equal(textarea.data.useAutoHeight, false);
  textarea.onLineChange({ detail: { lineCount: 2 } });
  assert.equal(textarea.data.useAutoHeight, true);
  textarea.data.minRows = 1;
  textarea.data.autoHeight = false;
  textarea.syncRows(1);
  assert.equal(textarea.data.lockedHeight, "44rpx");
  textarea.onLineChange({ detail: { lineCount: 10 } });
  assert.equal(textarea.data.lockedHeight, "44rpx");
});

test("search trigger modes, legacy action and explicit empty text", () => {
  const r = runtime("search/index.ts");
  const search = r.instance;
  const sync = () =>
    r.spec.observers[
      "_innerValue, focused, actionTrigger, actionText, action"
    ].call(search);
  search.data.action = "取消";
  sync();
  assert.equal(search.data.showAction, false);
  search.data._innerValue = "query";
  sync();
  assert.equal(search.data.showAction, true);
  search.data._innerValue = "";
  search.data.actionTrigger = "focus";
  search.data.focused = true;
  sync();
  assert.equal(search.data.showAction, true);
  search.data.actionTrigger = "never";
  sync();
  assert.equal(search.data.showAction, false);
  search.data.actionTrigger = "always";
  sync();
  assert.equal(search.data.showAction, true);
  search.data.actionText = "";
  sync();
  assert.equal(search.data.showAction, false);
});

test("form defaults to no shake and respects both item override values", async () => {
  const r = runtime("form/index.ts");
  const form = r.instance;
  let didShake;
  const item = {
    data: { name: "name", shakeOnError: null },
    setValidateState(status, message, shake) {
      didShake = shake;
    },
  };
  form.getRelationNodes = () => [item];
  form.data.model = { name: "" };
  form.data.rules = { name: [{ required: true }] };
  await form.validateField("name");
  assert.equal(didShake, false);
  form.data.shakeOnError = true;
  await form.validateField("name");
  assert.equal(didShake, true);
  item.data.shakeOnError = false;
  await form.validateField("name");
  assert.equal(didShake, false);
  form.data.shakeOnError = false;
  item.data.shakeOnError = true;
  await form.validateField("name");
  assert.equal(didShake, true);
});

test("radio relations propagate configuration and remain controlled", () => {
  const r = runtime("radio-group/index.ts");
  const group = r.instance;
  const configs = [];
  group.getRelationNodes = () =>
    ["a", "b"].map((name) => ({
      data: { name },
      syncFromGroup: (...args) => configs.push(args),
    }));
  group.data._innerValue = "a";
  group.data.optionType = "button";
  group.data.buttonStyle = "solid";
  group.data.icon = "check";
  group.syncChildren();
  assert.equal(configs[0][0], true);
  assert.equal(configs[0][2].first, true);
  assert.equal(configs[1][2].last, true);
  assert.equal(configs[0][2].buttonStyle, "solid");
  group.selectItem("b");
  assert.equal(group.data._innerValue, "a");
  assert.equal(r.events.at(-1).value, "b");
  group.data.disabled = true;
  const count = r.events.length;
  group.selectItem("b");
  assert.equal(r.events.length, count);
});

test("keyboard rise cancels focus guard, blur and disabled clear both states", () => {
  const r = runtime("common/behaviors/optimistic-focus.ts");
  const input = r.instance;
  r.spec.lifetimes.attached.call(input);
  input.onControlTap();
  r.advance(500);
  input.onKeyboardHeightChange({ detail: { height: 300 } });
  r.advance(1000);
  assert.equal(input.data.focused, true);
  assert.equal(r.timers.size, 0);
  assert.equal(r.events.at(-1).name, "keyboardheightchange");
  input.onBlur({ detail: {} });
  assert.equal(input.data.focused, false);
  input.onControlTap();
  r.spec.observers["disabled, readonly"].call(input, true, false);
  assert.equal(input.data.focused, false);
  assert.equal(r.timers.size, 0);
  input.data.disabled = true;
  input.onControlTap();
  assert.equal(input.data.focused, false);
});

test("upload respects single selection, size, deduplication and updated capacity", () => {
  const requests = [];
  const r = runtime("upload/index.ts", {
    chooseMedia: (options) => requests.push(options),
  });
  const upload = r.instance;
  upload.data.maxCount = 4;
  upload.data.maxSelectCount = 2;
  upload.data.maxSize = 200;
  upload.onChoose();
  upload.onChoose();
  assert.equal(requests.length, 1);
  assert.equal(requests[0].count, 2);
  upload.data.files = [
    { url: "existing" },
    { url: "second" },
    { url: "third" },
  ];
  requests[0].success({
    tempFiles: [
      { tempFilePath: "large", size: 201 },
      { tempFilePath: "existing", size: 100 },
      { tempFilePath: "valid", size: 200 },
      { tempFilePath: "extra", size: 100 },
    ],
  });
  assert.equal(r.events[0].name, "oversize");
  assert.equal(r.events[0].detail.maxSize, 200);
  assert.equal(r.events[1].detail.files.length, 1);
  assert.equal(r.events[1].detail.files[0].url, "valid");
  assert.equal(upload.data.files.length, 3);
  requests[0].complete();
  upload.data.multiple = false;
  upload.onChoose();
  assert.equal(requests[1].count, 1);
  r.spec.lifetimes.detached.call(upload);
  const count = r.events.length;
  requests[1].success({ tempFiles: [{ tempFilePath: "late", size: 20 }] });
  assert.equal(r.events.length, count);
});

test("upload file-list alias, retry and deletion honor state and permissions", () => {
  const r = runtime("upload/index.ts");
  const upload = r.instance;
  upload.data.files = [{ url: "legacy" }];
  upload.data.fileList = [
    { url: "failed", status: "failed" },
    { url: "busy", status: "uploading" },
  ];
  r.spec.observers["files, fileList"].call(upload);
  assert.equal(upload.data.resolvedFiles[0].url, "failed");
  const event = (index) => ({ currentTarget: { dataset: { index } } });
  upload.onRetry(event(1));
  upload.onRetry(event(-1));
  assert.equal(r.events.length, 0);
  upload.onRetry(event(0));
  assert.equal(r.events.at(-1).name, "retry");
  upload.data.retryable = false;
  upload.onRetry(event(0));
  assert.equal(r.events.length, 1);
  upload.onRemove(event(1));
  assert.equal(r.events.length, 1);
  upload.onRemove(event(0));
  assert.deepEqual(
    r.events.slice(-2).map((event) => event.name),
    ["remove", "delete"],
  );
  upload.data.deletableWhenUploading = true;
  upload.onRemove(event(1));
  assert.equal(r.events.at(-1).detail.file.url, "busy");
  upload.data.disabled = true;
  const count = r.events.length;
  upload.onRemove(event(0));
  upload.onRetry(event(0));
  assert.equal(r.events.length, count);
});

test("native button forwards details and blocks loading or disabled callbacks", () => {
  const r = runtime("button/index.ts");
  const button = r.instance;
  const detail = { code: "test-code" };
  for (const type of [
    "getuserinfo",
    "contact",
    "getphonenumber",
    "getrealtimephonenumber",
    "error",
    "opensetting",
    "launchapp",
    "agreeprivacyauthorization",
  ]) {
    button.onNativeEvent({ type, detail });
    assert.equal(r.events.at(-1).name, type);
    assert.equal(r.events.at(-1).detail, detail);
  }
  button.onChooseAvatar({ detail });
  assert.equal(r.events.at(-1).name, "chooseavatar");
  const count = r.events.length;
  button.data.loading = true;
  button.onNativeEvent({ type: "contact", detail });
  button.onTap({ detail });
  button.data.loading = false;
  button.data.disabled = true;
  button.onChooseAvatar({ detail });
  assert.equal(r.events.length, count);
});

test("stepper keeps fractional boundaries and controlled input with new variants", () => {
  const r = runtime("stepper/index.ts");
  const stepper = r.instance;
  stepper.data._innerValue = 0.1;
  stepper.data.step = 0.2;
  stepper.data.max = 0.3;
  stepper.onPlus();
  assert.equal(r.events.at(-1).value, 0.3);
  assert.equal(stepper.data._innerValue, 0.1);
  stepper.data._innerValue = 0.3;
  const count = r.events.length;
  stepper.onPlus();
  assert.equal(r.events.length, count);
  stepper.onBlur({ detail: { value: "4" } });
  assert.equal(r.events.at(-1).value, 0.3);
  stepper.data.disabled = true;
  stepper.onMinus();
  assert.equal(r.events.length, count + 1);
});

test('optimistic focus protects the first 120ms, reconciles a real blur and rejects readonly or detached events',()=>{
 const r=runtime('common/behaviors/optimistic-focus.ts'),f=r.instance;r.spec.lifetimes.attached.call(f);f.onControlTap();assert.equal(f.data.focused,true);f.onFocus({detail:{}});f.onBlur({detail:{value:'a'}});r.advance(119);assert.equal(f.data.focused,true);r.advance(1);assert.equal(f.data.focused,false);
 f.onControlTap();f.onBlur({detail:{}});f.onFocus({detail:{}});r.advance(200);assert.equal(f.data.focused,true);f.data.readonly=true;r.spec.observers['disabled, readonly'].call(f,false,true);assert.equal(f.data.focused,false);f.onControlTap();assert.equal(f.data.focused,false);r.spec.lifetimes.detached.call(f);const count=r.events.length;f.onFocus({detail:{}});f.onBlur({detail:{}});assert.equal(r.events.length,count);
});
