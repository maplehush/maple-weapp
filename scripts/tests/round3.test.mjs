import { composeSpec } from './component-spec.mjs';
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import vm from "node:vm";
import test from "node:test";
import ts from "typescript";

function runtime(component, wx = {}, clock = {}) {
  let spec;
  const root = path.resolve("src");
  function load(file) {
    const context = {
      exports: {},
      Date,
      Behavior: (value) => value,
      setTimeout,
      clearTimeout,
      ...clock,
      wx: { nextTick: (callback) => callback(), ...wx },
      require(name) {
        if (name.endsWith("behaviors/controlled"))
          return { controlledBehavior: {} };
        if (name.endsWith("super-component"))
          return {
            SuperComponent: (value) => {
              spec = value;
            },
          };
        return load(path.resolve(path.dirname(file), `${name}.ts`));
      },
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
    return context.exports;
  }
  const exports = load(path.join(root, component));
  if (["popup/index.ts", "overlay/index.ts", "notify/index.ts"].includes(component)) spec = composeSpec(spec);
  const patches = [];
  const instance = spec
    ? {
        data: {
          ...Object.fromEntries(
            Object.entries(spec.properties ?? {}).map(([key, property]) => [
              key,
              property.value,
            ]),
          ),
          ...spec.data,
        },
        ...spec.methods,
        setData(patch) {
          patches.push(patch);
          Object.assign(this.data, patch);
        },
      }
    : null;
  return { spec, instance, exports, patches };
}

test("circle progress clamps input, covers exact endpoints and sequences both crossing directions", () => {
  const { circleProgress, clampPercent } = runtime(
    "common/utils/progress.ts",
  ).exports;
  for (const [input, expected] of [
    [NaN, 0],
    [Infinity, 0],
    [-10, 0],
    [120, 100],
    [25.6, 26],
  ])
    assert.equal(clampPercent(input), expected);
  for (const [percentage, right, left] of [
    [0, -180, -180],
    [25, -90, -180],
    [50, 0, -180],
    [75, 0, -90],
    [100, 0, 0],
  ]) {
    const state = circleProgress(percentage, percentage);
    assert.equal(state.rightDeg, right);
    assert.equal(state.leftDeg, left);
  }
  const rising = circleProgress(80, 20);
  assert.equal(rising.rightTransition, "transform 150ms ease-in 0ms");
  assert.equal(rising.leftTransition, "transform 150ms ease-out 150ms");
  const falling = circleProgress(40, 70);
  assert.equal(falling.leftTransition, "transform 200ms ease-in 0ms");
  assert.equal(falling.rightTransition, "transform 100ms ease-out 200ms");
  assert.match(circleProgress(50, 20).rightTransition, /300ms/);
});

test("progress initializes without animation and updates both halves in one patch, preserving aliases", () => {
  const r = runtime("progress/index.ts");
  const progress = r.instance;
  progress.data.percentage = 75;
  r.spec.lifetimes.attached.call(progress);
  assert.equal(progress.data.clamped, 75);
  assert.equal(progress.data.rightTransition, "none");
  r.patches.length = 0;
  progress.data.percentage = 25;
  r.spec.observers["percentage, percent"].call(progress);
  assert.equal(r.patches.length, 1);
  assert.equal(progress.data.rightDeg, -90);
  assert.equal(progress.data.leftDeg, -180);
  progress.data.percent = 0;
  r.spec.observers["percentage, percent"].call(progress);
  assert.equal(progress.data.clamped, 0);
  progress.data.percent = null;
  r.spec.observers["percentage, percent"].call(progress);
  assert.equal(progress.data.clamped, 25);
  const count = r.patches.length;
  progress.updateCircle(25);
  assert.equal(r.patches.length, count);
  progress.data.strokeWidth = 8;
  r.spec.observers.strokeWidth.call(progress, 8);
  assert.equal(progress.data.computedStroke, "8rpx");
});

test("navbar center title reserves actual operation widths and ignores stale detach results", async () => {
  const r = runtime("navbar/index.ts");
  const navbar = r.instance;
  navbar.$allRect = async () => [
    { left: 0, right: 375 },
    { left: 12, right: 60 },
    { left: 230, right: 279 },
  ];
  navbar.measureTitleSpace();
  await Promise.resolve();
  assert.equal(navbar.data.titleSafeSide, 153);
  let resolve;
  navbar.$allRect = () =>
    new Promise((done) => {
      resolve = done;
    });
  navbar.measureTitleSpace();
  r.spec.lifetimes.detached.call(navbar);
  resolve([
    { left: 0, right: 375 },
    { left: 12, right: 60 },
    { left: 100, right: 279 },
  ]);
  await Promise.resolve();
  assert.equal(navbar.data.titleSafeSide, 153);
});

test("icon catalog covers all glyphs once and retains every documented addition", () => {
  const config = JSON.parse(readFileSync("src/icon/icons.config.json", "utf8"));
  const groups = config.groups.flatMap((group) => group.icons);
  assert.equal(groups.length, 82);
  assert.equal(new Set(groups).size, 82);
  assert.deepEqual([...groups].sort(), [...config.icons].sort());
  const font = readFileSync("src/icon/font.scss", "utf8");
  for (const icon of groups)
    assert(font.includes(`.m-icon-${icon}::before`), icon);
  const categoryIcons = runtime(
    "../example/pages/shared/registry.ts",
  ).exports.COMPONENT_GROUPS.map((group) => group.icon);
  assert.equal(new Set(categoryIcons).size, 6);
  assert.equal(runtime("back-top/index.ts").instance.data.icon, "arrow-up");
});

test("load-more dispatches only the action allowed by the current status", () => {
  const r = runtime("load-more/index.ts");
  const events = [];
  r.instance.$emit = (name) => events.push(name);
  for (const status of ["idle", "loading", "nomore", "no-more", "error"]) {
    r.instance.data.status = status;
    r.instance.onTap();
  }
  assert.deepEqual(events, ["load", "retry"]);
  assert.equal(r.instance.data.errorText, null);
});
test("empty custom image sizing accepts numbers and preserves preset overrides", () => {
  const r = runtime("empty/index.ts");
  assert.equal(r.instance.data.imageSize, "180rpx");
  r.spec.observers.imageSize.call(r.instance, 120);
  assert.equal(r.instance.data.computedImageSize, "120rpx");
  r.instance.data.image = "/custom.png";
  r.instance.data.title = "";
  r.spec.observers["preset, icon, title, description"].call(r.instance);
  assert.equal(r.instance.data.resolvedTitle, "");
  assert.equal(runtime("back-top/index.ts").instance.data.theme, "primary");
});

test("grid relations propagate changing gutter and clear removed offset and padding", () => {
  const col = runtime("col/index.ts");
  const row = runtime("row/index.ts");
  row.instance.getRelationNodes = () => [col.instance];
  row.instance.data.gutter = 20;
  row.spec.relations["../col/index"].linked.call(row.instance, col.instance);
  col.instance.data.span = 8;
  col.instance.data.offset = 4;
  col.instance.updateStyle();
  assert.match(col.instance.data.colStyle, /padding-left: 10rpx/);
  assert.match(col.instance.data.colStyle, /max-width: 33.333/);
  assert.match(col.instance.data.colStyle, /margin-left:/);
  row.instance.data.gutter = -1;
  row.spec.observers.gutter.call(row.instance, -1);
  col.instance.data.offset = 0;
  col.instance.data.span = Infinity;
  col.instance.updateStyle();
  assert.equal(row.instance.data.rowStyle, "");
  assert(!col.instance.data.colStyle.includes("padding-left"));
  assert(!col.instance.data.colStyle.includes("margin-left"));
  assert.match(col.instance.data.colStyle, /flex: 1 1 0%/);
});
test("link dispatches native route modes and blocks disabled actions", () => {
  const calls = [];
  const wx = Object.fromEntries(
    ["navigateTo", "redirectTo", "switchTab", "reLaunch", "navigateBack"].map(
      (name) => [name, (options) => calls.push({ name, options })],
    ),
  );
  const r = runtime("link/index.ts", wx);
  const events = [];
  r.instance.$emit = (name, detail) => events.push({ name, detail });
  r.instance.data.url = "/pages/index/index";
  for (const mode of [
    "navigate",
    "redirect",
    "switchTab",
    "reLaunch",
    "navigateBack",
  ]) {
    r.instance.data.openType = mode;
    r.instance.onTap({ detail: {} });
  }
  assert.deepEqual(
    calls.map((call) => call.name),
    ["navigateTo", "redirectTo", "switchTab", "reLaunch", "navigateBack"],
  );
  r.instance.data.disabled = true;
  r.instance.onTap({});
  assert.equal(events.length, 5);
  r.instance.data.disabled = false;
  r.instance.data.url = "";
  r.instance.data.openType = "navigate";
  r.instance.onTap({});
  assert.equal(calls.length, 5);
});
test("navbar home emits URL and falls back from switchTab to reLaunch", () => {
  const calls = [];
  const r = runtime("navbar/index.ts", {
    switchTab(options) {
      calls.push("switchTab");
      options.fail();
    },
    reLaunch(options) {
      calls.push(options.url);
    },
  });
  const events = [];
  r.instance.$emit = (name, detail) => events.push({ name, detail });
  r.instance.onHomeTap();
  assert.deepEqual(calls, ["switchTab", "/pages/index/index"]);
  assert.equal(events[0].name, "home");
  r.instance.data.homeUrl = "";
  r.instance.onHomeTap();
  assert.equal(calls.length, 2);
  assert.equal(events.length, 2);
});
test("tabbar supports name alias while preserving controlled value", () => {
  const r = runtime("tabbar/index.ts");
  const active = [];
  r.instance.getRelationNodes = () => [
    {
      data: { name: "home", value: "old" },
      setActive(value) {
        active.push(value);
      },
    },
  ];
  r.instance.data._innerValue = "home";
  r.instance.syncChildren();
  assert.deepEqual(active, [true]);
  const events = [];
  const reclicks = [];
  r.instance.$emit = (name, detail) => reclicks.push({ name, detail });
  r.instance._triggerChange = (value) => events.push(value);
  r.instance.onChildTap("home");
  r.instance.onChildTap("user");
  assert.deepEqual(events, ["user"]);
  assert.equal(reclicks[0].name, "reclick");
  assert.equal(reclicks[0].detail.index, 0);
  assert.equal(r.instance.data._innerValue, "home");
});

test("steps propagate status, direction and readonly while preserving controlled current", () => {
  const parent = runtime("steps/index.ts"),
    children = Array.from({ length: 3 }, () => runtime("step-item/index.ts"));
  parent.instance.getRelationNodes = () =>
    children.map((child) => child.instance);
  children.forEach(
    (child) => (child.instance.getRelationNodes = () => [parent.instance]),
  );
  parent.instance.data.current = 1;
  parent.instance.data.currentStatus = "error";
  parent.instance.data.layout = "vertical";
  parent.instance.updateChildren();
  assert.deepEqual(
    children.map((child) => child.instance.data.computedStatus),
    ["finish", "error", "wait"],
  );
  const events = [];
  parent.instance.$emit = (name, detail) => events.push(detail);
  children[2].instance.onTap();
  assert.equal(events.length, 0);
  parent.instance.data.readonly = false;
  parent.instance.updateChildren();
  children[2].instance.onTap();
  assert.equal(events[0].current, 2);
  assert.equal(parent.instance.data.current, 1);
  children[0].instance.data.status = "wait";
  children[0].spec.observers.status.call(children[0].instance);
  assert.equal(children[0].instance.data.computedStatus, "wait");
});
test("sidebar resolves implicit indices, unmatched selections and disabled items", () => {
  const parent = runtime("side-bar/index.ts"),
    children = Array.from({ length: 3 }, () =>
      runtime("side-bar-item/index.ts"),
    );
  parent.instance.getRelationNodes = () =>
    children.map((child) => child.instance);
  children.forEach(
    (child) => (child.instance.getRelationNodes = () => [parent.instance]),
  );
  parent.instance.data.value = 1;
  parent.instance.updateChildren();
  assert.equal(children[1].instance.data.active, true);
  assert.equal(children[0].instance.data.isPrevActive, true);
  parent.instance.data.value = "missing";
  parent.instance.updateChildren();
  assert(
    children.every(
      (child) =>
        !child.instance.data.active &&
        !child.instance.data.isPrevActive &&
        !child.instance.data.isNextActive,
    ),
  );
  const events = [];
  parent.instance.$emit = (name, detail) => events.push(detail);
  children[2].instance.data.disabled = true;
  children[2].instance.onTap();
  assert.equal(events.length, 0);
  children[2].instance.data.disabled = false;
  children[2].instance.onTap();
  assert.equal(events[0].value, 2);
  children[0].instance.data.value = "first";
  parent.instance.data.value = "first";
  children[0].spec.observers.value.call(children[0].instance);
  assert.equal(children[0].instance.data.active, true);
});
test("index-list locates across child selector scopes, deduplicate vibration and clear detached work", async () => {
  const timers = new Map();
  let serial = 0;
  const vibrations = [];
  const r = runtime(
    "index-list/index.ts",
    { vibrateShort: () => vibrations.push(true) },
    {
      setTimeout(fn) {
        timers.set(++serial, fn);
        return serial;
      },
      clearTimeout(id) {
        timers.delete(id);
      },
    },
  );
  const i = r.instance;
  const events = [];
  i.$emit = (name, detail) => events.push(detail);
  i.data.indexList = ["A", "B", "C"];
  i.$rect = async (selector) =>
    selector.includes("sidebar")
      ? { top: 0, height: 90 }
      : { top: 100, height: 400 };
  i.data.groups = ["A", "B", "C"].map(index => ({index, items: []}));
  i.$allRect = async () => [0,1,2].map(n => ({top: 100+n*200,height:200}));
  r.spec.lifetimes.attached.call(i);
  i.refreshAnchors();
  i._measureBar();
  await new Promise(setImmediate);
  i._selectByIndex(2);
  assert.equal(i.data.scrollTop, 400);
  assert.equal(i.data.activeAnchor, "C");
  i._selectByIndex(2);
  assert.equal(events.length, 1);
  assert.equal(vibrations.length, 1);
  i.onSidebarTouchMove({ touches: [{ clientY: -10 }] });
  assert.equal(i.data.activeAnchor, "A");
  i.onSidebarTouchEnd();
  assert.equal(timers.size, 1);
  const callback = [...timers.values()][0];
  timers.clear();
  callback();
  assert.equal(i.data.showTip, false);
  i.onScroll({ detail: { scrollTop: 201 } });
  assert.equal(i.data.activeAnchor, "B");
  i.onSidebarTouchEnd();
  r.spec.lifetimes.detached.call(i);
  assert.equal(timers.size, 0);
  const count = r.patches.length;
  i._selectByIndex(0);
  assert.equal(r.patches.length, count);
});

test("date picker handles leap centuries, month changes and all four output modes", () => {
  const { buildDateState, monthDays } = runtime(
    "common/utils/date-picker.ts",
  ).exports;
  assert.equal(monthDays(2024, 2), 29);
  assert.equal(monthDays(2026, 2), 28);
  assert.equal(monthDays(1900, 2), 28);
  assert.equal(monthDays(2000, 2), 29);
  const config = {
    mode: "date",
    value: "2024-01-31",
    startYear: 1900,
    endYear: 2100,
  };
  assert.equal(buildDateState(config, [2024, 2, 31, 0, 0]).value, "2024-02-29");
  assert.equal(buildDateState(config, [2026, 2, 31, 0, 0]).value, "2026-02-28");
  assert.equal(
    buildDateState({ ...config, mode: "year-month", value: "2026-12" }).value,
    "2026-12",
  );
  assert.equal(
    buildDateState({ ...config, mode: "time", value: "14:30" }).value,
    "14:30",
  );
  assert.equal(
    buildDateState({ ...config, mode: "datetime", value: "2026-12-18 14:30" })
      .value,
    "2026-12-18 14:30",
  );
});
test("date picker clamps exact lower/upper boundaries and reversals without empty columns", () => {
  const { buildDateState } = runtime("common/utils/date-picker.ts").exports;
  const config = {
    mode: "datetime",
    value: "2026-01-01 00:00",
    startYear: 2020,
    endYear: 2030,
    start: "2026-02-28 09:30",
    end: "2026-03-05 18:15",
  };
  let state = buildDateState(config);
  assert.equal(state.value, "2026-02-28 09:30");
  assert.equal(state.columns[4][0].value, 30);
  state = buildDateState({ ...config, value: "2027-01-01 00:00" });
  assert.equal(state.value, "2026-03-05 18:15");
  assert.equal(state.columns[4].at(-1).value, 15);
  state = buildDateState({ ...config, start: config.end, end: config.start });
  assert.equal(state.value, "2026-03-05 18:15");
  assert(state.columns.every((col) => col.length === 1));
  state = buildDateState({
    ...config,
    mode: "time",
    value: "08:00",
    start: "09:30",
    end: "18:15",
  });
  assert.equal(state.value, "09:30");
});
test("picker preserves linked drafts, excludes disabled values and closes once per session", () => {
  const r = runtime("picker/index.ts"),
    picker = r.instance,
    events = [];
  picker.$emit = (name, detail) => events.push({ name, detail });
  picker.data.visible = true;
  picker.data.value = ["zj", "hz"];
  picker.data.columns = [
    [
      { label: "浙江", value: "zj" },
      { label: "江苏", value: "js" },
    ],
    [{ label: "杭州", value: "hz" }],
  ];
  r.spec.observers.visible.call(picker, true);
  picker.onPickerChange({ detail: { value: [1, 0] } });
  assert.equal(events.at(-1).detail.value[0], "js");
  picker.data.columns = [
    picker.data.columns[0],
    [
      { label: "南京", value: "nj" },
      { label: "禁用", value: "off", disabled: true },
    ],
  ];
  r.spec.observers.columns.call(picker);
  assert.equal(
    picker._getResult(picker.data.selectedIndexes).value.join("/"),
    "js/nj",
  );
  picker.onPickerChange({ detail: { value: [1, 1] } });
  assert.equal(picker._getResult(picker.data.selectedIndexes).value[1], "nj");
  picker.onConfirm();
  picker.onCancel();
  picker.onPopupVisibleChange({ detail: { visible: false } });
  assert.equal(events.filter((e) => e.name === "visible-change").length, 1);
  r.spec.observers.visible.call(picker, true);
  picker.data.columns = [[{ label: "禁用", value: "off", disabled: true }]];
  picker.syncColumns([]);
  assert.equal(picker.data.canConfirm, false);
  const count = events.length;
  picker.onConfirm();
  assert.equal(events.length, count);
});
test("cascader renders custom keys, truncates branches and returns complete paths", () => {
  const r = runtime("cascader/index.ts"),
    c = r.instance,
    events = [];
  c.$emit = (name, detail) => events.push({ name, detail });
  c.data.visible = true;
  c.data.keys = { label: "text", value: "id", children: "nodes" };
  c.data.options = [
    {
      text: "浙江",
      id: 0,
      nodes: [{ text: "杭州", id: "hz", nodes: [{ text: "西湖", id: "xh" }] }],
    },
    { text: "禁用", id: "off", disabled: true },
  ];
  r.spec.observers.visible.call(c, true);
  assert.equal(c.data.displayList[0].label, "浙江");
  const tap = (index) =>
    c.onOptionTap({ currentTarget: { dataset: { index } } });
  tap(1);
  assert.equal(events.length, 0);
  tap(0);
  assert.equal(c.data.activeTab, 1);
  tap(0);
  tap(0);
  const result = events.find((event) => event.name === "finish");
  assert.deepEqual(Array.from(result.detail.value), [0, "hz", "xh"]);
  c.onClose();
  assert.equal(events.filter((e) => e.name === "visible-change").length, 1);
});
test("cascader lazy options updates preserve the pending path and do not finish early", () => {
  const r = runtime("cascader/index.ts"),
    c = r.instance,
    events = [];
  c.$emit = (name, detail) => events.push({ name, detail });
  c.data.visible = true;
  c.data.lazy = true;
  c.data.options = [{ label: "浙江", value: "zj" }];
  r.spec.observers.visible.call(c, true);
  c.onOptionTap({ currentTarget: { dataset: { index: 0 } } });
  assert.equal(c.data.activeTab, 1);
  assert.equal(
    events.some((e) => e.name === "finish"),
    false,
  );
  c.data.options = [
    {
      label: "浙江",
      value: "zj",
      children: [{ label: "杭州", value: "hz", leaf: true }],
    },
  ];
  r.spec.observers["options, keys"].call(c);
  assert.equal(c.data.currentList[0].label, "杭州");
  c.onOptionTap({ currentTarget: { dataset: { index: 0 } } });
  assert.equal(
    events.find((e) => e.name === "finish").detail.value.join("/"),
    "zj/hz",
  );
});

test("calendar rejects invalid dates and supports leap days and timestamp zero", () => {
  const { toDayStart, calendarMonth, normalizeSelection } = runtime(
    "common/utils/calendar.ts",
  ).exports;
  const config = {
    type: "single",
    minDate: "",
    maxDate: "",
    marks: {},
    firstDayOfWeek: 1,
    startText: "开始",
    endText: "结束",
  };
  assert(Number.isNaN(toDayStart("2026-02-29")));
  assert(Number.isNaN(toDayStart("bad")));
  assert.equal(
    runtime("common/utils/calendar.ts").exports.formatDateKey(
      toDayStart("0001-01-01"),
    ),
    "0001-01-01",
  );
  assert(Number.isFinite(toDayStart(0)));
  assert.equal(
    calendarMonth(2024, 2, [], config).days.filter((day) => !day.empty).length,
    29,
  );
  assert.equal(
    calendarMonth(2026, 2, [], config).days.filter((day) => !day.empty).length,
    28,
  );
  assert.equal(calendarMonth(2024, 2, [], config).weekdays[0], "一");
  assert.equal(normalizeSelection(0, config)[0], toDayStart(0));
});
test("calendar normalizes bounds, marks and duplicate selections and paints same-day ranges", () => {
  const { toDayStart, calendarMonth, normalizeSelection, selectCalendarDay } =
    runtime("common/utils/calendar.ts").exports;
  const config = {
    type: "multiple",
    minDate: "2024-02-01",
    maxDate: "2024-03-31",
    marks: {
      "2024-02-10": { disabled: true },
      "2024-02-14": { bottom: "¥399" },
    },
    firstDayOfWeek: 0,
    startText: "入住",
    endText: "离店",
  };
  const list = normalizeSelection(
    ["bad", "2024-01-01", "2024-02-10", "2024-02-14", "2024-02-14"],
    config,
  );
  assert.equal(list.length, 1);
  assert.equal(
    calendarMonth(2024, 2, list, config).days.find(
      (day) => day.key === "2024-02-14",
    ).bottomText,
    "¥399",
  );
  const ts = toDayStart("2024-02-14"),
    range = selectCalendarDay([ts], ts, "range");
  assert.equal(
    calendarMonth(2024, 2, range, { ...config, type: "range" }).days.find(
      (day) => day.timestamp === ts,
    ).state,
    "selected",
  );
  assert.equal(
    selectCalendarDay(range, toDayStart("2024-02-20"), "range").length,
    1,
  );
  assert.equal(selectCalendarDay([ts], ts, "multiple").length, 0);
  assert.equal(
    calendarMonth(2024, 2, [], {
      ...config,
      minDate: "2024-03-01",
      maxDate: "2024-02-01",
    })
      .days.filter((day) => !day.empty)
      .every((day) => day.disabled),
    true,
  );
});
test("calendar retains inline draft month, ignores disabled dates, and closes once", () => {
  const r = runtime("calendar/index.ts"),
    c = r.instance,
    events = [];
  c.$emit = (name, detail) => events.push({ name, detail });
  c.data.usePopup = false;
  c.data.value = "2024-02-29";
  c.data.minDate = "2024-02-01";
  c.data.maxDate = "2024-03-31";
  r.spec.lifetimes.attached.call(c);
  assert.equal(c.data.viewMonth, 2);
  assert.equal(c.data.canPrev, false);
  c.onNextMonth();
  assert.equal(c.data.viewMonth, 3);
  const index = c.data.days.findIndex((day) => day.key === "2024-03-05");
  c.onDayTap({ currentTarget: { dataset: { index } } });
  assert.equal(events[0].detail.formatted, "2024-03-05");
  c.data.value = events[0].detail.value;
  r.spec.observers["value, type, usePopup"].call(c);
  assert.equal(c.data.viewMonth, 3);
  c.data.usePopup = true;
  c.data.visible = true;
  r.spec.observers.visible.call(c, true);
  c.onConfirm();
  c.onClose();
  c.onPopupVisibleChange({ detail: { visible: false } });
  assert.equal(
    events.filter((event) => event.name === "visible-change").length,
    1,
  );
});

test("native and web catalogs have identical groups and all Batch 1–4 demos", async () => {
  const { componentCatalog, companionParents } =
    await import("../../docs/scripts/component-catalog.mjs");
  const { COMPONENT_GROUPS } = runtime(
    "../example/pages/shared/registry.ts",
  ).exports;
  assert.equal(COMPONENT_GROUPS.length, 6);
  assert.equal(new Set(COMPONENT_GROUPS.map((group) => group.icon)).size, 6);
  for (const group of COMPONENT_GROUPS) {
    const web = componentCatalog.find((item) => item.text === group.title);
    assert(web);
    assert.deepEqual(
      Array.from(group.items, (item) => item.id).sort(),
      web.items.map((item) => item.id).sort(),
    );
  }
  const map = readFileSync("docs/.vitepress/theme/demos/index.ts", "utf8");
  for (const id of [
    "row",
    "link",
    "tabbar",
    "steps",
    "side-bar",
    "index-list",
    "picker",
    "date-time-picker",
    "cascader",
    "calendar",
  ])
    assert(new RegExp(`["']?${id}["']?\\s*:`).test(map), id);
  const ids = componentCatalog.flatMap((group) =>
    group.items.map((item) => item.id),
  );
  assert.equal(ids.length, new Set(ids).size);
  assert.equal(ids.length, 68);
  assert(ids.includes('config-provider'));
  assert(!ids.includes('avatar-group'));
  assert.equal(companionParents['avatar-group'], 'avatar');
  const mapped = new Set([...ids, ...Object.keys(companionParents)]);
  const { componentInventory } = await import('../component-inventory.mjs');
  const inventory = await componentInventory();
  assert.equal(mapped.size, inventory.componentCount);
  for (const component of inventory.components) assert(mapped.has(component.id), component.id);
  const avatar = readFileSync('src/avatar/README.md', 'utf8');
  assert(avatar.includes('## AvatarGroup 头像组'));
  assert(avatar.includes('--m-avatar-group-offset'));

});

test("overlay retains its exit portal and ignores stale after-leave after reopening", () => {
  const r = runtime("overlay/index.ts"),
    overlay = r.instance;
  r.spec.lifetimes.attached.call(overlay);
  overlay.triggerEvent = () => {};
  overlay.data.visible = true;
  r.spec.observers.visible.call(overlay, true);
  assert.equal(overlay.data.realVisible, true);
  overlay.data.visible = false;
  overlay._leave();
  overlay._finishLeave();
  assert.equal(overlay.data.realVisible, false);
  overlay.data.visible = true;
  r.spec.observers.visible.call(overlay, true);
  overlay._finishLeave();
  assert.equal(overlay.data.realVisible, true);
  r.spec.observers.duration.call(overlay, 0);
  assert.equal(overlay.data.resolvedDuration, 0);
  r.spec.lifetimes.detached.call(overlay);
});
test("popup new actions retain controlled visibility and request close once", () => {
  const r = runtime("popup/index.ts"),
    popup = r.instance,
    events = [];
  popup.$emit = (name, detail) => events.push({ name, detail });
  popup.triggerEvent = popup.$emit;
  popup.data.visible = true;
  r.spec.observers.visible.call(popup, true);
  popup.onConfirmTap();
  assert.equal(popup.data.visible, true);
  assert.equal(events.at(-1).name, "confirm");
  popup.onCloseBtnTap();
  popup.onOverlayTap();
  assert.equal(
    events.filter((event) => event.name === "visible-change").length,
    1,
  );
  assert.equal(
    events.find((event) => event.name === "close").detail.trigger,
    "close-btn",
  );
  r.spec.observers.visible.call(popup, true);
  popup.onCancelTap();
  assert.equal(events.at(-2).name, "cancel");
  assert.equal(events.at(-1).detail.trigger, "cancel");
  for (const [placement, name] of [
    ["top", "slide-down"],
    ["left", "slide-left"],
    ["right", "slide-right"],
    ["center", "dialog-bounce"],
  ]) {
    r.spec.observers.placement.call(popup, placement);
    assert.equal(popup.data.transitionName, name);
  }
});
test("sticky rebuilds and disconnects observers and ignores obsolete callbacks", () => {
  const r = runtime("sticky/index.ts"),
    sticky = r.instance,
    observers = [],
    events = [];
  sticky.$emit = (name, detail) => events.push(detail);
  sticky.createIntersectionObserver = () => {
    const obj = {
      relativeToViewport() {
        return this;
      },
      observe(selector, callback) {
        this.callback = callback;
      },
      disconnect() {
        this.disconnected = true;
      },
    };
    observers.push(obj);
    return obj;
  };
  r.spec.lifetimes.attached.call(sticky);
  r.spec.lifetimes.ready.call(sticky);
  observers[0].callback({
    boundingClientRect: { top: -5 },
    intersectionRatio: 0,
  });
  assert.equal(sticky.data.fixed, true);
  sticky.data.offsetTop = 20;
  r.spec.observers["offsetTop, disabled"].call(sticky);
  assert.equal(observers[0].disconnected, true);
  observers[0].callback({
    boundingClientRect: { top: 200 },
    intersectionRatio: 1,
  });
  assert.equal(sticky.data.fixed, true);
  sticky.data.disabled = true;
  r.spec.observers["offsetTop, disabled"].call(sticky);
  assert.equal(sticky.data.fixed, false);
  assert.equal(events.at(-1).fixed, false);
  r.spec.lifetimes.detached.call(sticky);
  observers[1].callback({
    boundingClientRect: { top: 0 },
    intersectionRatio: 0,
  });
  assert.equal(sticky.data.fixed, false);
});
test("grid normalizes columns and propagates live card and interaction configuration", () => {
  const r = runtime("grid/index.ts"),
    child = runtime("grid-item/index.ts");
  r.instance.getRelationNodes = () => [child.instance];
  r.instance.data.column = 0;
  r.instance.data.gutter = -5;
  r.instance.syncChildren();
  assert.equal(r.instance.data.resolvedColumn, 1);
  assert.equal(r.instance.data.resolvedGutter, 0);
  r.instance.data.column = 3;
  r.instance.data.gutter = 16;
  r.instance.data.square = true;
  r.instance.data.border = false;
  r.instance.data.clickable = false;
  r.instance.syncChildren();
  assert.equal(child.instance.data.square, true);
  assert.equal(child.instance.data.hasGutter, true);
  assert.equal(child.instance.data.border, false);
  const events = [];
  child.instance.$emit = (name) => events.push(name);
  child.instance.onTap();
  assert.deepEqual(events, ["click"]);
});

test("count-down clock corrects background delay, pauses exact remaining time and finishes once", () => {
  let now = 0,
    serial = 0;
  const timers = new Map(),
    ticks = [];
  let finished = 0;
  const { createCountDownClock } = runtime(
    "common/utils/count-down.ts",
    {},
    {
      Date: { now: () => now },
      setTimeout(fn, delay) {
        timers.set(++serial, { fn, delay });
        return serial;
      },
      clearTimeout(id) {
        timers.delete(id);
      },
    },
  ).exports;
  const clock = createCountDownClock(
    (value) => ticks.push(value),
    () => finished++,
  );
  clock.reset(2500);
  assert.equal(finished, 0);
  clock.start();
  now = 375;
  clock.pause();
  assert.equal(ticks.at(-1), 2125);
  assert.equal(timers.size, 0);
  clock.start();
  clock.hide();
  now += 2000;
  clock.show();
  assert.equal(ticks.at(-1), 125);
  now += 200;
  clock.show();
  assert.equal(ticks.at(-1), 0);
  assert.equal(finished, 1);
  assert.equal(timers.size, 0);
  clock.show();
  assert.equal(finished, 1);
  clock.reset(0, true);
  assert.equal(finished, 1);
  clock.dispose();
});
test("count-down callbacks can restart without stale scheduling and format day/hour/millisecond tokens", () => {
  let now = 0,
    serial = 0;
  const timers = new Map();
  const r = runtime(
    "common/utils/count-down.ts",
    {},
    {
      Date: { now: () => now },
      setTimeout(fn) {
        timers.set(++serial, fn);
        return serial;
      },
      clearTimeout(id) {
        timers.delete(id);
      },
    },
  );
  const text = r.exports.countdownDisplay(90061007, "DD HH:mm:ss.SSS SS S");
  assert.equal(text.formattedTime, "01 01:01:01.007 00 0");
  assert.equal(
    r.exports.countdownDisplay(90000000, "HH:mm:ss").formattedTime,
    "25:00:00",
  );
  let clock,
    completed = 0;
  clock = r.exports.createCountDownClock(
    (value) => {
      if (value === 0) clock.reset(1000, true);
    },
    () => completed++,
  );
  clock.reset(1000, true);
  now = 1000;
  const fn = [...timers.values()][0];
  timers.clear();
  fn();
  assert.equal(completed, 0);
  assert.equal(timers.size, 1);
  clock.dispose();
  assert.equal(timers.size, 0);
});
test("rate uses real item bounds for half scores and ignores disabled and stale measurement", async () => {
  const r = runtime("rate/index.ts"),
    rate = r.instance,
    events = [];
  rate.$emit = (name, detail) => events.push(detail);
  r.spec.lifetimes.attached.call(rate);
  rate.data.allowHalf = true;
  rate.$allRect = async () =>
    Array.from({ length: 5 }, (_, i) => ({
      left: i * 30,
      right: i * 30 + 20,
      width: 20,
    }));
  rate.onTouchStart({ touches: [{ clientX: 5 }] });
  await new Promise(setImmediate);
  assert.equal(events.at(-1).value, 0.5);
  rate.onTouchMove({ touches: [{ clientX: 45 }] });
  assert.equal(events.at(-1).value, 2);
  rate.onTouchMove({ touches: [{ clientX: 45 }] });
  assert.equal(events.length, 2);
  rate.data.disabled = true;
  r.spec.observers["disabled, readonly"].call(rate);
  rate.onTouchMove({ touches: [{ clientX: 145 }] });
  assert.equal(events.length, 2);
  rate.data.disabled = false;
  let resolve;
  rate.$allRect = () => new Promise((done) => (resolve = done));
  rate.onTouchStart({ touches: [{ clientX: 5 }] });
  r.spec.lifetimes.detached.call(rate);
  resolve([{ left: 0, right: 20, width: 20 }]);
  await new Promise(setImmediate);
  assert.equal(events.length, 2);
});
test("slider WXS keeps physical handle values while sorting range output and applies final/cancel state", () => {
  const source = readFileSync("src/slider/slider.wxs", "utf8"),
    context = { module: { exports: {} } };
  vm.runInNewContext(source, context);
  const wxs = context.module.exports,
    state = {},
    calls = [],
    styles = {};
  const owner = {
    getState: () => state,
    selectComponent: (selector) => ({
      setStyle(value) {
        styles[selector] = value;
      },
    }),
    callMethod(name, payload) {
      calls.push({ name, payload });
    },
  };
  wxs.onConfig(
    {
      min: 0,
      max: 100,
      step: 10,
      range: true,
      disabled: false,
      v1: 20,
      v2: 70,
      trackLeft: 0,
      trackWidth: 100,
    },
    null,
    owner,
  );
  wxs.onTouchStart({ currentTarget: { dataset: { thumb: "left" } } }, owner);
  wxs.onTouchMove({ touches: [{ clientX: 95 }] }, owner);
  assert.equal(styles[".m-slider__thumb--left"].left, "100%");
  assert.equal(calls.at(-1).payload.v1, 100);
  assert.equal(calls.at(-1).payload.value.join("/"), "70/100");
  wxs.onTouchEnd({ changedTouches: [{ clientX: 80 }] }, owner);
  assert.equal(calls.at(-1).name, "onDragEnd");
  assert.equal(calls.at(-1).payload.value.join("/"), "70/80");
  wxs.onTouchStart({ currentTarget: { dataset: { thumb: "right" } } }, owner);
  wxs.onTouchCancel({}, owner);
  assert.equal(calls.at(-1).name, "onDragCancel");
  assert.equal(wxs.snapToStep(0.300000000000004, 0, 1, 0.1), 0.3);
});
test("slider normalization includes step updates, zero values and disabled drag guards", () => {
  const { sliderVisual } = runtime("common/utils/slider.ts").exports;
  assert.equal(sliderVisual(0, -10, 10, 1, false).v1, 0);
  assert.equal(sliderVisual(0.31, 0, 1, 0.1, false).v1, 0.3);
  assert.equal(sliderVisual([80, 20], 0, 100, 1, true).v1, 20);
  const r = runtime("slider/index.ts"),
    slider = r.instance,
    events = [];
  slider.$emit = (name, detail) => events.push({ name, detail });
  r.spec.lifetimes.attached.call(slider);
  slider.data.disabled = true;
  slider.onDragEnd({ value: 70 });
  assert.equal(events.length, 0);
});

test("dropdown measures the latest requested child and cancels obsolete open work on close/detach", async () => {
  const r = runtime("dropdown-menu/index.ts"),
    menu = r.instance,
    requests = [],
    calls = [];
  const children = [0, 1].map((index) => ({
    data: { disabled: false },
    getDisplayTitle: () => "item" + index,
    toggle: (show, cfg) => calls.push({ index, show, cfg }),
  }));
  menu.getRelationNodes = () => children;
  menu.$rect = () => new Promise((resolve) => requests.push(resolve));
  r.spec.lifetimes.attached.call(menu);
  const tap = (index) =>
    menu.onBarTap({ currentTarget: { dataset: { index } } });
  tap(0);
  tap(1);
  requests[0]({ bottom: 100 });
  await Promise.resolve();
  assert.equal(calls.filter((call) => call.show).length, 0);
  requests[1]({ bottom: 180 });
  await Promise.resolve();
  assert.equal(menu.data.activeIndex, 1);
  assert.equal(calls.find((call) => call.show).cfg.top, 180);
  tap(0);
  menu.close();
  requests[2]({ bottom: 220 });
  await Promise.resolve();
  assert.equal(menu.data.activeIndex, -1);
  assert.equal(calls.filter((call) => call.show).length, 1);
  tap(0);
  r.spec.lifetimes.detached.call(menu);
  requests[3]({ bottom: 240 });
  await Promise.resolve();
  assert.equal(calls.filter((call) => call.show).length, 1);
});

test("dropdown item preserves numeric values, rejects disabled options and stale animation callbacks", () => {
  const ticks = [],
    timers = new Map();
  let id = 0;
  const r = runtime(
      "dropdown-item/index.ts",
      { nextTick: (cb) => ticks.push(cb) },
      {
        setTimeout(cb) {
          timers.set(++id, cb);
          return id;
        },
        clearTimeout(id) {
          timers.delete(id);
        },
      },
    ),
    item = r.instance;
  item.setData = function (patch, callback) {
    Object.assign(this.data, patch);
    callback?.();
  };
  const events = [];
  let closed = 0;
  item.$emit = (name, detail) => events.push({ name, detail });
  item.getRelationNodes = () => [
    {
      close() {
        closed++;
      },
      updateItems() {},
    },
  ];
  r.spec.lifetimes.attached.call(item);
  item.data.value = 0;
  item.data.options = [
    { label: "zero", value: 0 },
    { label: "blocked", value: 1, disabled: true },
  ];
  assert.equal(item.getDisplayTitle(), "zero");
  item.toggle(true, {
    top: 80,
    zIndex: 1100,
    closeOnClickOverlay: false,
    duration: 0,
  });
  const staleReveal = [...timers.values()][0];
  item.toggle(false);
  staleReveal();
  assert.equal(item.data.active, false);
  item.toggle(true);
  const reveal = [...timers.entries()][0];
  timers.delete(reveal[0]); reveal[1]();
  assert.equal(item.data.active, true);
  assert.equal(timers.size, 0);
  item.onOptionTap({ currentTarget: { dataset: { index: 1 } } });
  assert.equal(events.length, 0);
  item.onOptionTap({ currentTarget: { dataset: { index: 0 } } });
  assert.equal(events[0].detail.value, 0);
  assert.equal(closed, 1);
  item.onOverlayTap();
  assert.equal(closed, 1);
  item.toggle(false);
  const late = [...timers.values()][0];
  r.spec.lifetimes.detached.call(item);
  late();
  assert.equal(item.data.visible, true);
});

test("popover computes all twelve placements and invalidates hidden or detached anchor measurements", async () => {
  const { popoverPosition, POPOVER_PLACEMENTS } = runtime(
    "common/utils/popover.ts",
  ).exports;
  const anchor = { width: 100, height: 40 },
    bubble = { width: 60, height: 20 };
  const expected = [
    [20, -29],
    [0, -29],
    [40, -29],
    [20, 49],
    [0, 49],
    [40, 49],
    [-69, 10],
    [-69, 0],
    [-69, 20],
    [109, 10],
    [109, 0],
    [109, 20],
  ];
  POPOVER_PLACEMENTS.forEach((p, i) => {
    const result = popoverPosition(p, anchor, bubble);
    assert.deepEqual([result.left, result.top], expected[i], p);
  });
  const ticks = [],
    pending = [],
    r = runtime("popover/index.ts", {
      nextTick: (cb) => ticks.push(cb),
      getWindowInfo: () => ({ windowWidth: 375 }),
    }),
    popover = r.instance;
  popover.$rect = () => new Promise((resolve) => pending.push(resolve));
  const events = [];
  popover.$emit = (name, detail) => events.push({ name, detail });
  r.spec.lifetimes.attached.call(popover);
  popover.data.visible = true;
  popover.reposition();
  ticks.shift()();
  popover.data.visible = false;
  popover.reposition();
  pending[0](anchor);
  pending[1](bubble);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(popover.data.positioned, false);
  popover.data.visible = true;
  popover.data.placement = "right-end";
  popover.reposition();
  ticks.shift()();
  pending[2](anchor);
  pending[3](bubble);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(popover.data.resolvedPlacement, "right-end");
  assert.match(popover.data.positionStyle, /left: 109px; top: 20px/);
  popover.data.actions = [
    { text: "disabled", disabled: true },
    { text: "share", value: 0 },
  ];
  popover.onActionTap({ currentTarget: { dataset: { index: 0 } } });
  assert.equal(events.length, 0);
  popover.onActionTap({ currentTarget: { dataset: { index: 1 } } });
  assert.equal(events[0].name, "select");
  assert.equal(events[0].detail.action.value, 0);
  assert.equal(events[1].detail.visible, false);
  popover.reposition();
  ticks.shift()();
  r.spec.lifetimes.detached.call(popover);
  pending[4](anchor);
  pending[5](bubble);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(popover.data.positioned, false);
});

test("swipe WXS locks direction, clamps both sides, cancels back and honors external reset during drag", () => {
  const context = { module: { exports: {} }, Math };
  vm.runInNewContext(readFileSync("src/swipe-cell/swipe.wxs", "utf8"), context);
  const wxs = context.module.exports,
    state = {},
    styles = [],
    calls = [];
  const owner = {
    getState: () => state,
    selectComponent: () => ({ setStyle: (style) => styles.push(style) }),
    callMethod: (name, detail) => calls.push({ name, detail }),
  };
  const cfg = {
    leftWidth: 80,
    rightWidth: 100,
    offset: 0,
    disabled: false,
    resetId: 0,
  };
  wxs.onConfig(cfg, null, owner);
  const touch = (x, y) => ({ touches: [{ clientX: x, clientY: y }] });
  wxs.onTouchStart(touch(100, 100), owner);
  assert.equal(wxs.onTouchMove(touch(103, 130), owner), undefined);
  wxs.onTouchMove(touch(190, 131), owner);
  wxs.onTouchEnd({}, owner);
  assert.equal(state.offset, 0);
  assert.equal(calls.filter((c) => c.name === "onSwipeFinish").length, 0);
  wxs.onTouchStart(touch(100, 100), owner);
  assert.equal(wxs.onTouchMove(touch(140, 101), owner), false);
  wxs.onTouchEnd({}, owner);
  assert.equal(state.offset, 80);
  assert.match(styles.at(-1).transform, /80px/);
  wxs.onTouchStart(touch(100, 100), owner);
  wxs.onTouchMove(touch(-500, 100), owner);
  assert.equal(state.offset, -100);
  wxs.onTouchCancel({}, owner);
  assert.equal(state.offset, 80);
  wxs.onTouchStart(touch(100, 100), owner);
  wxs.onTouchMove(touch(20, 100), owner);
  wxs.onConfig({ ...cfg, resetId: 1 }, cfg, owner);
  assert.equal(state.offset, 0);
  assert.equal(state.dragging, false);
  wxs.onTouchEnd({}, owner);
  assert.equal(state.offset, 0);
  wxs.onTouchStart(touch(100, 100), owner);
  wxs.onTouchMove(touch(60, 100), owner);
  wxs.onTouchEnd({}, owner);
  assert.equal(state.offset, -100);
  wxs.onConfig({ ...cfg, disabled: true }, cfg, owner);
  wxs.onTouchStart(touch(100, 100), owner);
  assert.equal(state.dragging, false);
});

test("swipe cell supports async side actions, deduplicates state events and ignores late slot measurements", async () => {
  let now = 1000;
  const r = runtime("swipe-cell/index.ts", {}, { Date: { now: () => now } }),
    cell = r.instance,
    pending = [],
    events = [];
  cell.$rect = () => new Promise((resolve) => pending.push(resolve));
  cell.$emit = (name, detail) => events.push({ name, detail });
  r.spec.lifetimes.attached.call(cell);
  cell.data.leftWidth = 80;
  cell.data.rightWidth = 100;
  cell.onSwipeFinish({ offset: -100, moved: true });
  cell.onSwipeFinish({ offset: -100 });
  assert.equal(events.filter((e) => e.name === "open").length, 1);
  cell.onCellTap();
  assert.equal(events.filter((e) => e.name === "click").length, 0);
  now += 400;
  cell.data.asyncClose = true;
  cell.onActionTap({ currentTarget: { dataset: { position: "right" } } });
  assert.equal(cell.data.offset, -100);
  assert.equal(events.at(-1).detail.position, "right");
  cell.close();
  assert.equal(cell.data.offset, 0);
  assert.equal(events.at(-1).name, "close");
  cell.data.asyncClose = false;
  cell.onSwipeFinish({ offset: 80 });
  cell.onCellTap();
  assert.equal(cell.data.offset, 0);
  assert.equal(events.at(-1).name, "close");
  cell._measureSlots();
  r.spec.lifetimes.detached.call(cell);
  pending[0]({ width: 500 });
  pending[1]({ width: 500 });
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(cell.data.leftWidth, 80);
});

test("batch 4 inventory covers every native README, registration, demo route, export and generated statistic", async () => {
  const { componentInventory } = await import("../component-inventory.mjs");
  const inventory = await componentInventory();
  const app = JSON.parse(readFileSync("example/app.json", "utf8"));
  for (const component of inventory.components) {
    assert.equal(
      app.usingComponents["m-" + component.id],
      `maple-weapp/${component.id}/index`,
      component.id,
    );
    assert.match(component.readme, /^#\s+/m);
  }
  const { COMPONENT_GROUPS } = runtime(
    "../example/pages/shared/registry.ts",
  ).exports;
  assert.equal(inventory.categoryCount, COMPONENT_GROUPS.length);
  assert.equal(
    inventory.categoryComponentCount,
    COMPONENT_GROUPS.flatMap((group) => group.items).length,
  );
  const stats = runtime("../example/pages/shared/component-stats.ts").exports;
  assert.equal(stats.COMPONENT_COUNT, inventory.componentCount);
  assert.equal(
    stats.CATEGORY_COMPONENT_COUNT,
    inventory.categoryComponentCount,
  );
  assert.equal(stats.CATEGORY_COUNT, inventory.categoryCount);
  const map = readFileSync("docs/.vitepress/theme/demos/index.ts", "utf8");
  for (const id of [
    "overlay",
    "sticky",
    "grid",
    "count-down",
    "rate",
    "slider",
    "dropdown-menu",
    "popover",
    "swipe-cell",
    "popup",
  ])
    assert(new RegExp(`["']?${id}["']?\\s*:`).test(map), id);
  const exports = readFileSync("src/index.ts", "utf8");
  for (const name of [
    "MCountDownTimeData",
    "MDropdownOption",
    "MPopoverAction",
  ])
    assert(exports.includes(name), name);
});

test("documentation synchronization is complete and does not rewrite unchanged files", async () => {
  const { execFileSync } = await import("node:child_process");
  const { statSync } = await import("node:fs");
  const { componentInventory } = await import("../component-inventory.mjs");
  execFileSync(process.execPath, ["docs/scripts/sync-docs.mjs"]);
  const inventory = await componentInventory();
  for (const { id, readme } of inventory.components) {
    const page = readFileSync(`docs/components/${id}.md`, "utf8");
    const adapted = readme.replace(
      /\]\((?:\.\/)?\.\.\/([a-z-]+)\/README(?:\.md)?(#[^\s)]*)?\)/g,
      (_, target, hash = "") => `](/components/${target}${hash})`,
    );
    assert(page.includes(adapted.trim()), id);
    assert(!/\]\([^)]*README/.test(page), id + " source-only link");
  }
  const menu = JSON.parse(
    readFileSync("docs/.vitepress/components-menu.json", "utf8"),
  );
  const { componentCatalog, companionParents } =
    await import("../../docs/scripts/component-catalog.mjs");
  assert.deepEqual(
    menu.slice(0, 6).map((group, index) => ({
      text: group.text,
      links: group.items.slice(0, componentCatalog[index].items.length).map((item) => item.link),
    })),
    componentCatalog.map((group) => ({
      text: group.text,
      links: group.items.map((item) => `/components/${item.id}`),
    })),
  );
  const links = menu.flatMap((group) => group.items.map((item) => item.link));
  assert.equal(links.length, inventory.categoryComponentCount);
  assert.equal(new Set(links).size, inventory.categoryComponentCount);
  for (const component of inventory.components) assert(links.includes(`/components/${component.id}`) || companionParents[component.id]);
  for (const [child, parent] of Object.entries(companionParents)) {
    const group = menu.find((group) => group.items.some((item) => item.link === `/components/${parent}`));
    assert(group, parent);
    assert(!links.includes(`/components/${child}`), child);
    assert(readFileSync(`docs/components/${child}.md`, "utf8").includes(`demoId: "${parent}"`));
  }
  assert.match(readFileSync('docs/components/overview.md', 'utf8'), /<ComponentOverview \/>/);
  const watched = [
    "docs/components/overview.md",
    "docs/components/popup.md",
    "docs/.vitepress/components-menu.json",
    "example/pages/shared/component-stats.ts",
    "docs/index.md",
  ];
  const times = watched.map((file) => statSync(file).mtimeMs);
  execFileSync(process.execPath, ["docs/scripts/sync-docs.mjs"]);
  assert.deepEqual(
    watched.map((file) => statSync(file).mtimeMs),
    times,
  );
});

test("list controller starts on the first page, blocks duplicate work and appends only the new chunk", async () => {
  const { createListController } = runtime(
      "common/utils/list-controller.ts",
    ).exports,
    requests = [],
    patches = [];
  const c = createListController({
    pageSize: 2,
    fetcher: (p) => new Promise((resolve) => requests.push({ p, resolve })),
    onPatch: (p) => patches.push(p),
  });
  const first = c.loadMore();
  assert.equal(requests[0].p.page, 1);
  await c.loadMore();
  assert.equal(requests.length, 1);
  requests[0].resolve({ items: [{ id: 1 }, { id: 2 }], hasMore: true });
  await first;
  assert.equal(c.getCount(), 2);
  const more = c.loadMore();
  assert.equal(requests[1].p.page, 2);
  requests[1].resolve({ items: [{ id: 3 }], hasMore: false });
  await more;
  assert.deepEqual(
    Object.keys(patches.at(-1)).filter((k) => k.startsWith("pages")),
    ["pages[1]"],
  );
  assert.equal(c.getItems().length, 3);
  assert.equal(patches.at(-1).loadStatus, "no-more");
  await c.loadMore();
  assert.equal(requests.length, 2);
  const snapshot = c.getItems();
  snapshot.length = 0;
  assert.equal(c.getCount(), 3);
});

test("list controller supersedes refreshes and in-flight loads without leaving transient flags stuck", async () => {
  const { createListController } = runtime(
      "common/utils/list-controller.ts",
    ).exports,
    requests = [],
    patches = [];
  const c = createListController({
    pageSize: 1,
    fetcher: (p) =>
      new Promise((resolve, reject) => requests.push({ p, resolve, reject })),
    onPatch: (p) => patches.push(p),
  });
  const init = c.init();
  requests[0].resolve({ items: ["old"], hasMore: true });
  await init;
  const more = c.loadMore(),
    refresh = c.refresh();
  assert.equal(patches.at(-1).refreshing, true);
  const reload = c.reload();
  assert.equal(patches.at(-1).refreshing, false);
  assert.equal(patches.at(-1).reloading, true);
  requests[3].resolve({ items: ["new"], hasMore: false });
  await reload;
  const count = patches.length;
  requests[1].resolve({ items: ["stale"] });
  requests[2].reject(new Error("stale"));
  await more;
  await refresh;
  assert.equal(patches.length, count);
  assert.deepEqual(Array.from(c.getItems()), ["new"]);
  const pending = c.refresh();
  c.reset();
  requests[4].resolve({ items: ["discard"] });
  await pending;
  assert.equal(c.getCount(), 0);
  assert.equal(patches.at(-1).totalCount, 0);
  const last = c.init();
  c.dispose();
  const before = patches.length;
  requests[5].resolve({ items: ["gone"] });
  await last;
  assert.equal(patches.length, before);
});

test("list controller retries exact failed pages and stops exhaustion independently of footer visibility", async () => {
  const { createListController } = runtime(
      "common/utils/list-controller.ts",
    ).exports,
    patches = [],
    calls = [];
  let fail = true;
  const c = createListController({
    pageSize: 2,
    initialPage: 0,
    minCountToShowNoMore: 100,
    fetcher: async ({ page }) => {
      calls.push(page);
      if (fail) {
        fail = false;
        throw new Error("network");
      }
      return { items: [page], hasMore: page === 0 };
    },
    onPatch: (p) => patches.push(p),
  });
  await c.init();
  assert.equal(patches.at(-1).emptyPreset, "error");
  assert.equal(patches.at(-1).empty, true);
  await c.retry();
  assert.equal(c.getCount(), 1);
  fail = true;
  await c.loadMore();
  assert.equal(patches.at(-1).loadStatus, "error");
  assert.equal(c.getCount(), 1);
  await c.loadMore();
  assert.equal(calls.length, 3);
  await c.retry();
  assert.deepEqual(calls, [0, 0, 1, 1]);
  assert.equal(patches.at(-1).loadStatus, "idle");
  await c.loadMore();
  assert.equal(calls.length, 4);
  fail = true;
  await c.refresh();
  assert.equal(patches.at(-1).empty, false);
  assert.equal(c.getCount(), 2);
  await c.retry();
  assert.equal(calls.at(-1), 0);
});

test("list controller normalizes paging options, supports flat lists and rejects overlapping patch paths", async () => {
  const { createListController } = runtime(
      "common/utils/list-controller.ts",
    ).exports,
    patches = [],
    params = [];
  const c = createListController({
    chunked: false,
    dataKey: "records",
    pageSize: 0,
    initialPage: -2,
    fetcher: async (p) => {
      params.push(p);
      return { items: p.page === 0 ? ["a"] : [], hasMore: true };
    },
    onPatch: (p) => patches.push(p),
  });
  await c.init();
  await c.loadMore();
  await c.loadMore();
  assert.equal(params.length, 2);
  assert.equal(params[0].page, 0);
  assert.equal(params[0].pageSize, 1);
  assert.deepEqual(Array.from(patches.at(-1).records), ["a"]);
  for (const dataKey of [
    "skeleton",
    "refreshing.x",
    "__proto__.x",
    "a.constructor",
    "a[bad]",
  ])
    assert.throws(() =>
      createListController({
        dataKey,
        fetcher: async () => ({ items: [] }),
        onPatch() {},
      }),
    );
});

test("paging-list refresh enforces minimum residence, survives reentry and clears detached work", () => {
  let now = 1000,
    id = 0;
  const timers = new Map(),
    ticks = [],
    events = [];
  class ClockDate extends Date {
    static now() {
      return now;
    }
  }
  const r = runtime(
      "paging-list/index.ts",
      {
        nextTick: (cb) => ticks.push(cb),
        vibrateShort() {},
        stopPullDownRefresh() {},
      },
      {
        Date: ClockDate,
        setTimeout(cb, delay) {
          timers.set(++id, { cb, at: now + delay });
          return id;
        },
        clearTimeout(key) {
          timers.delete(key);
        },
      },
    ),
    list = r.instance;
  const advance = (to) => {
    now = to;
    let due;
    while ((due = [...timers].find(([, t]) => t.at <= now))) {
      timers.delete(due[0]);
      due[1].cb();
    }
  };
  list.$emit = (name) => events.push(name);
  r.spec.lifetimes.attached.call(list);
  list._showBanner("done");
  list.onRefresherRefresh();
  list.onRefresherRefresh();
  assert.deepEqual(events, ["refresh"]);
  ticks.shift()();
  advance(1239);
  assert.equal(list.data.refresherStatus, "loading");
  advance(1240);
  assert.equal(list.data.refresherStatus, "complete");
  assert.equal(list.data.bannerVisible, true);
  assert.equal(list.data.innerTriggered, true);
  assert.equal(list.data.isPulling, true);
  list.data.refreshing = true;
  r.spec.observers.refreshing.call(list, true);
  advance(2000);
  assert.equal(list.data.innerTriggered, true);
  list.onRefresherRestore();
  assert.equal(list.data.refresherStatus, "loading");
  list.data.refreshing = false;
  r.spec.observers.refreshing.call(list, false);
  advance(2000);
  assert.equal(list.data.refresherStatus, "complete");
  advance(2450);
  assert.equal(list.data.innerTriggered, false);
  assert.equal(list.data.refresherStatus, "pulling");
  assert.equal(list.data.isPulling, false);
  list.data.completeDuration = 0;
  list.onRefresherRefresh();
  ticks.shift()();
  advance(2690);
  assert.equal(list.data.innerTriggered, false);
  list.data.refreshBanner = "done";
  list._showBanner("done");
  assert.equal(list.data.bannerVisible, true);
  const beforeStale = r.patches.length;
  list.data.refreshing = true;
  list.onRefresherPulling({ detail: { dy: 80 } });
  list.data.refreshing = false;
  assert.equal(r.patches.length, beforeStale);
  const stale = [...timers.values()].map((t) => t.cb);
  r.spec.lifetimes.detached.call(list);
  const patches = r.patches.length;
  stale.forEach((cb) => cb());
  assert.equal(r.patches.length, patches);
  assert.equal(timers.size, 0);
});

test("paging-list caches current native contexts, guards loads and updates back-top only on edges", () => {
  const r = runtime("paging-list/index.ts"),
    list = r.instance,
    queries = [],
    scrolls = [],
    events = [];
  list.$emit = (name) => events.push(name);
  list.createSelectorQuery = () => ({
    select: () => ({ node: () => ({ exec: (cb) => queries.push(cb) }) }),
  });
  r.spec.lifetimes.attached.call(list);
  list._cacheScrollContext();
  list._cacheScrollContext();
  queries[0]([{ node: { scrollTo: () => assert.fail("stale context") } }]);
  queries[1]([{ node: { scrollTo: (p) => scrolls.push(p) } }]);
  list.scrollToTop(false);
  assert.equal(scrolls[0].animated, false);
  list.data.backTop = true;
  const before = r.patches.length;
  for (let i = 0; i < 100; i++)
    list.onScroll({ detail: { scrollTop: 400 + i } });
  assert.equal(r.patches.length, before + 1);
  list.onScroll({ detail: { scrollTop: 1 } });
  assert.equal(list.data.showBackTop, false);
  list.data.backTopThreshold = 0;
  list.onScroll({ detail: { scrollTop: 0 } });
  assert.equal(list.data.showBackTop, true);
  list.data.refreshing = true;
  list.onScrollToLower();
  list.onLoadMoreTap();
  assert.equal(events.filter((e) => e === "load").length, 0);
  list.data.refreshing = false;
  list.onLoadMoreTap();
  assert.equal(events.at(-1), "load");
  list.data.loadStatus = "error";
  list.onLoadMoreTap();
  assert.equal(events.at(-1), "retry");
  list._cacheScrollContext();
  list.scrollToTop();
  assert.equal(list.data.fallbackScrollTop, 0.01);
  list.scrollToTop();
  assert.equal(list.data.fallbackScrollTop, 0);
  r.spec.lifetimes.detached.call(list);
  queries[2]([{ node: { scrollTo: () => assert.fail("detached") } }]);
});

test("paging-list pulling uses one patch per threshold edge, normalizes px heights and supports haptic opt-out", () => {
  let haptics = 0;
  const r = runtime("paging-list/index.ts", {
      vibrateShort() {
        haptics++;
      },
      getWindowInfo: () => ({ windowWidth: 375 }),
    }),
    list = r.instance;
  r.spec.lifetimes.attached.call(list);
  assert.equal(list.data.refresherStatus, "pulling");
  const start = r.patches.length;
  for (let dy = 1; dy <= 8; dy++) list.onRefresherPulling({ detail: { dy } });
  assert.equal(r.patches.length, start);
  list.onRefresherPulling({ detail: { dy: 9 } });
  assert.equal(list.data.isPulling, true);
  assert.equal(r.patches.length, start + 1);
  for (let dy = 10; dy < 64; dy++) list.onRefresherPulling({ detail: { dy } });
  assert.equal(r.patches.length, start + 1);
  list.onRefresherPulling({ detail: { dy: 64 } });
  list.onRefresherPulling({ detail: { dy: 90 } });
  assert.equal(r.patches.length, start + 2);
  assert.equal(list.data.refresherStatus, "ready");
  assert.equal(haptics, 1);
  list.onRefresherPulling({ detail: { dy: 5 } });
  assert.equal(r.patches.length, start + 3);
  assert.equal(list.data.isPulling, false);
  assert.equal(list.data.refresherStatus, "pulling");
  list.data.haptics = false;
  list.onRefresherPulling({ detail: { dy: 80 } });
  assert.equal(haptics, 1);
  list.onRefresherRestore();
  assert.equal(list.data.isPulling, false);
  list.onRefresherPulling({ detail: { dy: 20 } });
  assert.equal(list.data.isPulling, true);
  list.onRefresherAbort();
  assert.equal(list.data.isPulling, false);
  list.data.headerOffset = 88;
  list._syncMetrics();
  assert.equal(list.data.resolvedHeaderOffset, 88);
  list.data.headerOffset = "96rpx";
  list.data.refresherThreshold = 0;
  list._syncMetrics();
  assert.equal(list.data.resolvedHeaderOffset, 48);
  assert.equal(list.data.resolvedThreshold, 1);
  const before = r.patches.length;
  r.spec.lifetimes.detached.call(list);
  list.onRefresherPulling({ detail: { dy: 0 } });
  assert.equal(r.patches.length, before);
});

test("paging-list keeps the native refresher direct and sized, routes footer actions once and uses flow navbar headers", async () => {
  const { existsSync } = await import("node:fs");
  assert.equal(existsSync("src/paging-list/refresher.wxs"), false);
  const template = readFileSync("src/paging-list/index.wxml", "utf8"),
    css = readFileSync("src/paging-list/index.scss", "utf8"),
    demo = readFileSync("example/pages/paging-list/shared.wxml", "utf8");
  assert(!template.includes("<wxs"));
  assert(template.includes('slot="refresher"'));
  assert(template.includes("height: {{resolvedThreshold}}px;"));
  assert(template.includes("m-paging-list__float-refresher"));
  assert(template.includes("resolvedHeaderOffset + 10"));
  assert(template.includes('bindrefresherpulling="onRefresherPulling"'));
  assert.equal((template.match(/bind:load="onLoadMoreTap"/g) || []).length, 2);
  assert(template.includes('auto-scroll="{{false}}"'));
  assert(css.includes("position: absolute;"));
  assert(demo.includes('fixed="{{false}}"'));
  assert(demo.includes('placeholder="{{false}}"'));
  const r = runtime("paging-list/index.ts"),
    list = r.instance,
    events = [];
  list.$emit = (name) => events.push(name);
  r.spec.lifetimes.attached.call(list);
  list.data.loadStatus = "error";
  list.onRetry();
  assert.deepEqual(events, ["retry"]);
  list.data.skeleton = true;
  list.onLoadMoreTap();
  assert.equal(events.length, 1);
  list.data.skeleton = false;
  list.onEmptyAction();
  assert.deepEqual(events, ["retry", "empty-action"]);
});

test("keyboard preserves rapid controlled input, handles decimal/length guards and closes once with latest draft", () => {
  let vibrations = 0;
  const r = runtime("keyboard/index.ts", {
      vibrateShort() {
        vibrations++;
      },
    }),
    keyboard = r.instance,
    events = [];
  keyboard.$emit = (name, detail) => {
    events.push({ name, detail });
    if (name === "confirm") keyboard.data.visible = false;
  };
  keyboard.data.visible = true;
  keyboard.data.type = "digit";
  r.spec.lifetimes.attached.call(keyboard);
  const tap = (key) =>
    keyboard.onKeyTap({ currentTarget: { dataset: { key } } });
  tap("1");
  tap("2");
  assert.equal(events.at(-1).detail.value, "12");
  keyboard.data.value = "1";
  r.spec.observers.value.call(keyboard, "1");
  tap("3");
  assert.equal(events.at(-1).detail.value, "123");
  tap(".");
  const before = events.length;
  tap(".");
  tap("X");
  assert.equal(events.length, before);
  assert.equal(vibrations, 4);
  keyboard.data.maxlength = 0;
  tap("4");
  assert.equal(events.length, before);
  keyboard.data.maxlength = -1;
  keyboard.onDeleteTap();
  assert.equal(events.at(-1).detail.value, "123");
  keyboard.onConfirmTap();
  assert.equal(events.find((e) => e.name === "confirm").detail.value, "123");
  assert.equal(events.filter((e) => e.name === "close").length, 1);
  keyboard.onConfirmTap();
  keyboard.onCloseTap();
  assert.equal(events.filter((e) => e.name === "close").length, 1);
});

test("keyboard shuffles only on each open/type transition and plate switches back when cleared", () => {
  let randomCalls = 0;
  const math = Object.create(Math);
  math.random = () => {
    randomCalls++;
    return 0.25;
  };
  const r = runtime("keyboard/index.ts", { vibrateShort() {} }, { Math: math }),
    keyboard = r.instance,
    events = [];
  keyboard.$emit = (name, detail) => events.push({ name, detail });
  keyboard.data.visible = true;
  keyboard.data.type = "random";
  r.spec.lifetimes.attached.call(keyboard);
  assert.equal(randomCalls, 9);
  const order = Array.from(keyboard.data.digits);
  assert.equal(new Set(order).size, 10);
  keyboard.data.value = "1";
  r.spec.observers.value.call(keyboard, "1");
  assert.equal(randomCalls, 9);
  assert.deepEqual(Array.from(keyboard.data.digits), order);
  keyboard.data.visible = false;
  keyboard._syncKeyboard();
  keyboard.data.visible = true;
  keyboard._syncKeyboard();
  assert.equal(randomCalls, 18);
  keyboard.data.type = "plate";
  keyboard.data.value = "";
  r.spec.observers.value.call(keyboard, "");
  keyboard._syncKeyboard();
  assert.equal(keyboard.data.plateMode, "province");
  keyboard.onKeyTap({ currentTarget: { dataset: { key: "京" } } });
  assert.equal(keyboard.data.plateMode, "alnum");
  keyboard.onDeleteTap();
  assert.equal(keyboard.data.plateMode, "province");
  assert.equal(events.at(-1).detail.value, "");
  r.spec.lifetimes.detached.call(keyboard);
  const count = events.length;
  keyboard.onKeyTap({ currentTarget: { dataset: { key: "沪" } } });
  assert.equal(events.length, count);
});

test("album normalizes independent duplicate keys, four-grid and complete high-resolution preview list", () => {
  const { albumLayout } = runtime("common/utils/album.ts").exports;
  const layout = albumLayout(
    ["same", "same", null, { url: "" }, 23, { url: "hd", thumb: "tiny" }],
    3,
    9,
    true,
  );
  assert.equal(layout.allUrls.length, 3);
  assert.equal(new Set(layout.displayList.map((i) => i.key)).size, 3);
  assert.equal(layout.displayList[2].thumb, "tiny");
  assert.equal(albumLayout(["1", "2", "3", "4"], 3, 9, true).actualColumn, 2);
  const r = runtime("album/index.ts", {
      previewImage: (options) => previews.push(options),
    }),
    album = r.instance,
    previews = [],
    events = [];
  album.data.urls = Array.from({ length: 12 }, (_, i) => ({
    url: "hd" + i,
    thumb: "thumb" + i,
  }));
  album.$emit = (name, detail) => {
    events.push({ name, detail });
    detail.urls.length = 0;
  };
  r.spec.lifetimes.attached.call(album);
  assert.equal(album.data.remainCount, 3);
  album.onItemTap({
    currentTarget: {
      dataset: { index: 8, key: album.data.displayList[8].key },
    },
  });
  assert.equal(previews[0].current, "hd8");
  assert.equal(previews[0].urls.length, 12);
  album.data.preview = false;
  album.onItemTap({ currentTarget: { dataset: { index: 0 } } });
  assert.equal(previews.length, 1);
  assert.equal(events.length, 2);
});

test("album measures a single image ratio and rejects invalid, replaced and detached image callbacks", () => {
  const r = runtime("album/index.ts"),
    album = r.instance;
  album.data.urls = [{ url: "hd", thumb: "small" }];
  r.spec.lifetimes.attached.call(album);
  const event = {
    currentTarget: {
      dataset: { index: 0, key: album.data.displayList[0].key },
    },
    detail: { width: 1200, height: 600 },
  };
  album.onImageLoad(event);
  assert.equal(album.data.singleRatio, "1200 / 600");
  album.onImageError(event);
  assert.equal(r.patches.at(-1)["displayList[0].failed"], true);
  album.data.displayList[0].failed = true;
  album.data.column = 4;
  album._syncList();
  assert.equal(album.data.displayList[0].failed, true);
  album.data.urls = ["new"];
  album._syncList();
  const before = r.patches.length;
  album.onImageLoad(event);
  album.onImageError(event);
  album.onImageError({ currentTarget: { dataset: { index: 999 } } });
  assert.equal(r.patches.length, before);
  assert.equal(album.data.singleRatio, "4 / 3");
  r.spec.lifetimes.detached.call(album);
  album.onImageLoad({
    currentTarget: { dataset: { index: 0 } },
    detail: { width: 100, height: 100 },
  });
  assert.equal(r.patches.length, before);
});

test("keyboard popup opts into touch passthrough without changing default popup locking", () => {
  const popup = runtime("popup/index.ts");
  assert.equal(popup.instance.data.lockScroll, true);
  const view = readFileSync("src/keyboard/index.wxml", "utf8"),
    popupView = readFileSync("src/popup/index.wxml", "utf8"),
    css = readFileSync("src/popup/index.scss", "utf8");
  assert(view.includes('lock-scroll="{{overlay}}"'));
  assert(popupView.includes("!overlay && !lockScroll"));
  assert(css.includes("pointer-events: none"));
  assert(css.includes("pointer-events: auto"));
  const icons = JSON.parse(readFileSync("src/icon/icons.config.json", "utf8"));
  assert(icons.icons.includes("delete"));
  assert.equal(
    icons.groups
      .flatMap((group) => group.icons)
      .filter((icon) => icon === "delete").length,
    1,
  );
  assert(readFileSync("src/icon/font.scss", "utf8").includes("m-icon-delete"));
});

test("code input normalizes full pasted values before truncating and renders masks and optional separators", () => {
  const { formatCodeValue, codeLength, codeCells } = runtime(
    "common/utils/code-input.ts",
  ).exports;
  assert.equal(formatCodeValue("ab-cDeF!", "upper", 6), "AB-CDE");
  assert.equal(formatCodeValue("12 34-56", "number", 6), "123456");
  assert.equal(formatCodeValue("a-1_b2!", "alphanumeric", 4), "a1b2");
  assert.equal(formatCodeValue("A😀B", "none", 2), "A😀");
  assert.equal(codeLength(Infinity), 6);
  assert.equal(codeLength(4.9), 4);
  const cells = codeCells("123", 6, true, true, false, "-", 0);
  assert.equal(cells[0].isDot, true);
  assert.equal(cells[3].active, true);
  assert.equal(cells.filter((c) => c.showSeparatorAfter).length, 1);
  assert.equal(cells[2].showSeparatorAfter, true);
  assert.equal(codeCells("1234", 4, "*", false, true, "", 0)[0].display, "*");
  assert(!codeCells("1", 1, false, true, false, "-", 0)[0].showSeparatorAfter);
});

test("code input confirms native focus once, keeps immediate cells and deduplicates full-value echoes", () => {
  const r = runtime("code-input/index.ts"),
    field = r.instance,
    events = [];
  field.$emit = (name, detail) => events.push({ name, detail });
  field.data.formatter = "upper";
  field.data.length = 4;
  r.spec.lifetimes.attached.call(field);
  field.onBoxTap();
  assert.equal(events.length, 0);
  assert.equal(field.data.nativeFocus, true);
  field.onFocus();
  field.onBoxTap();
  field.onFocus();
  assert.equal(events.filter((e) => e.name === "focus").length, 1);
  assert.equal(field.onInput({ detail: { value: "abcd" } }), "ABCD");
  assert.equal(field.data.cells.map((c) => c.display).join(""), "ABCD");
  assert.equal(events.filter((e) => e.name === "complete").length, 1);
  field.data.value = "ABCD";
  r.spec.observers.value.call(field, "ABCD");
  field.onInput({ detail: { value: "abcd" } });
  assert.equal(events.filter((e) => e.name === "complete").length, 1);
  field.onInput({ detail: { value: "abc" } });
  field.onInput({ detail: { value: "abcd" } });
  assert.equal(events.filter((e) => e.name === "complete").length, 2);
  field.blur();
  field.onBlur();
  assert.equal(events.filter((e) => e.name === "blur").length, 1);
  assert(!field.data.cells.some((c) => c.active));
});

test("code input custom keyboard completes through controlled values and ignores obsolete echoes and detached focus", () => {
  const ticks = [],
    r = runtime("code-input/index.ts", { nextTick: (cb) => ticks.push(cb) }),
    field = r.instance,
    events = [];
  field.$emit = (name, detail) => events.push({ name, detail });
  field.data.length = 4;
  field.data.useSystemKeyboard = false;
  field.data.autoFocus = true;
  r.spec.lifetimes.attached.call(field);
  ticks.shift()();
  assert.equal(field.data.focused, true);
  assert.equal(field.data.nativeFocus, false);
  field.data.value = "1234";
  r.spec.observers.value.call(field, "1234");
  assert.equal(events.filter((e) => e.name === "complete").length, 1);
  field.data.disabled = true;
  r.spec.observers.disabled.call(field, true);
  assert.equal(field.data.focused, false);
  const count = events.length;
  field.onBoxTap();
  field.onInput({ detail: { value: "0000" } });
  assert.equal(events.length, count);
  field.data.disabled = false;
  field.data.useSystemKeyboard = true;
  field.onInput({ detail: { value: "1" } });
  field.onInput({ detail: { value: "12" } });
  r.spec.observers.value.call(field, "1");
  assert.equal(field.data.innerValue, "12");
  r.spec.lifetimes.detached.call(field);
  const patches = r.patches.length;
  field.onFocus();
  field.onBlur();
  assert.equal(r.patches.length, patches);
  const fresh = runtime("code-input/index.ts", {
    nextTick: (cb) => ticks.push(cb),
  });
  fresh.instance.$emit = () => assert.fail("detached auto focus");
  fresh.instance.data.autoFocus = true;
  fresh.spec.lifetimes.attached.call(fresh.instance);
  fresh.spec.lifetimes.detached.call(fresh.instance);
  ticks.shift()();
});

test("text formats prices defensively and masks Unicode names without exposing overlapping phone segments", () => {
  const { parsePriceParts, formatNameText, formatPhoneText, textDisplay } =
    runtime("common/utils/text.ts").exports;
  const price = parsePriceParts("1234567.89", 2);
  assert.equal(price.intPart, "1,234,567");
  assert.equal(price.decPart, ".89");
  assert.equal(parsePriceParts(-1234, 0).intPart, "-1,234");
  assert.equal(parsePriceParts(1, 999).decPart.length, 21);
  assert.equal(parsePriceParts(Infinity, 2).valid, false);
  assert.equal(
    textDisplay("bad", "price", false, "", "¥", 2).displayText,
    "bad",
  );
  assert.equal(textDisplay(0, "text", false, "", "", 2).displayText, "0");
  assert.equal(formatNameText("👩小明", true), "👩*明");
  assert.equal(formatNameText("张三", true), "张*");
  assert.equal(formatPhoneText("13800138000", true), "138****8000");
  assert.equal(formatPhoneText("1234567", true), "123*567");
});

test("text date formatter handles leap days, epoch zero, seconds/milliseconds, repeated tokens and ISO offsets", () => {
  const { formatDateText } = runtime("common/utils/text.ts").exports;
  assert.equal(
    formatDateText("2024-02-29 12:34:56", "YYYY/MM/DD HH:mm:ss YYYY"),
    "2024/02/29 12:34:56 2024",
  );
  assert.equal(formatDateText("2023-02-29", "YYYY-MM-DD"), "2023-02-29");
  assert.equal(formatDateText("2024-13-01", "YYYY-MM-DD"), "2024-13-01");
  assert.equal(
    formatDateText("2024-01-01 25:00:00", "YYYY-MM-DD"),
    "2024-01-01 25:00:00",
  );
  const epoch = new Date(0),
    pad = (n) => String(n).padStart(2, "0");
  assert.equal(
    formatDateText(0, "YYYY-MM-DD HH:mm:ss"),
    `${epoch.getFullYear()}-${pad(epoch.getMonth() + 1)}-${pad(epoch.getDate())} ${pad(epoch.getHours())}:${pad(epoch.getMinutes())}:${pad(epoch.getSeconds())}`,
  );
  assert.equal(
    formatDateText(1700000000, "YYYY-MM-DD HH:mm:ss"),
    formatDateText(1700000000000, "YYYY-MM-DD HH:mm:ss"),
  );
  const iso = "2024-02-29T12:34:56+08:00";
  assert.equal(
    formatDateText(iso, "YYYY-MM-DD HH:mm:ss"),
    formatDateText(new Date(iso).getTime(), "YYYY-MM-DD HH:mm:ss"),
  );
  assert.equal(formatDateText("not a date", "YYYY"), "not a date");
});

test("text copies display/override text after success, calls original phone first and ignores detached callbacks", () => {
  const copies = [],
    calls = [],
    events = [],
    r = runtime("text/index.ts", {
      setClipboardData: (options) => copies.push(options),
      makePhoneCall: (options) => calls.push(options),
    }),
    text = r.instance;
  text.$emit = (name, detail) => events.push({ name, detail });
  text.data.text = 0;
  text.data.copyable = true;
  r.spec.lifetimes.attached.call(text);
  text.onTap();
  assert.equal(copies[0].data, "0");
  assert.equal(events.filter((e) => e.name === "copy").length, 0);
  copies[0].success();
  assert.equal(events.at(-1).name, "copy");
  text.data.copyText = "override";
  text.onTap();
  assert.equal(copies[1].data, "override");
  text.data.mode = "phone";
  text.data.text = "13800138000";
  text.data.encrypt = true;
  text.data.call = true;
  text._syncDisplay();
  text.onTap();
  assert.equal(calls[0].phoneNumber, "13800138000");
  assert.equal(copies.length, 2);
  r.spec.lifetimes.detached.call(text);
  const before = events.length;
  copies[1].success();
  text.onTap();
  assert.equal(events.length, before);
});

test('batch1 validator handles whitespace, array bounds, reusable global patterns and rejected validators', async () => {
  const { validateRules } = runtime('form/validator.ts').exports;
  assert.match(await validateRules('   ', [{required:true}], {}, '用户名'), /用户名不能为空/);
  assert.equal(await validateRules(0, [{required:true,min:0}], {}), '');
  assert.ok(await validateRules(['a'], [{min:2}], {}));
  const pattern=/^a$/g;
  assert.equal(await validateRules('a', [{pattern}], {}), '');
  assert.equal(await validateRules('a', [{pattern}], {}), '');
  assert.equal(await validateRules('', [{validator:async()=>{throw Error('offline')},message:'稍后重试'}], {}), '稍后重试');
});

test('batch1 existing form merges item rules and required while preserving field result API', async () => {
  const r=runtime('form/index.ts');const f=r.instance;
  let state;const item={data:{name:'value',label:'姓名',required:true,rules:[{min:3}],shakeOnError:false},setValidateState:(...args)=>state=args};
  f.getRelationNodes=()=>[item];f.data.model={value:' '};
  assert.equal((await f.validateField('value')).name,'value');
  assert.equal(state[0],'error');f.data.model={value:'abc'};
  assert.equal(await f.validateField('value'),null);
  f.clearValidate('value');assert.equal(state[0],'');
});

test('result resolves legacy status aliases and theme fallback, preserving actions', () => {
  const r = runtime('result/index.ts'), x = r.instance, events = [];
  x.$emit = name => events.push(name);
  for (const status of ['success','error','warning','info','waiting']) {
    x.data.status = status; x._syncVisual();
    assert.equal(x.data.resolvedTheme, status === 'info' ? 'default' : status);
    assert.ok(x.data.resolvedIcon);
  }
  x.data.status = ''; x.data.theme = 'error'; x.data.icon = 'star'; x._syncVisual();
  assert.equal(x.data.resolvedTheme, 'error'); assert.equal(x.data.resolvedIcon, 'star');
  x.onPrimaryTap(); x.onSecondaryTap(); assert.deepEqual(events, ['primary-click', 'secondary-click']);
});

function gestureRuntime(file) {
  const context={module:{exports:{}},Math};vm.runInNewContext(readFileSync(file,'utf8'),context);
  const state={},styles=[],calls=[];
  return {wxs:context.module.exports,state,styles,calls,owner:{getState:()=>state,selectComponent:selector=>({setStyle:style=>styles.push({selector,style})}),callMethod:(name,detail)=>calls.push({name,detail})}};
}
function floatingTouch(x,y,timeStamp=0,content=false){return {touches:[{identifier:1,clientX:x,clientY:y}],timeStamp,currentTarget:{dataset:{content}}};}

test('floating anchors reject nonfinite and empty values, deduplicate and retain caller order',()=>{
  const {panelAnchors,finite}=runtime('common/utils/floating.ts').exports;
  const raw=[600,100,360,100,NaN,Infinity,0,-1,'200',null];
  assert.deepEqual(Array.from(panelAnchors(raw)),[100,360,600]);assert.equal(raw[0],600);
  assert.deepEqual(Array.from(panelAnchors([NaN,Infinity])),[100,360,600]);
  assert.deepEqual(Array.from(panelAnchors([12,48,70])),[48,70]);
  assert.equal(finite(0,16),0);assert.equal(finite(Infinity,16),16);
});

test('fab WXS keeps moves in view layer, snaps within bounds and suppresses drag tap only',()=>{
  const r=gestureRuntime('src/fab/fab.wxs'),{wxs,owner,state,calls}=r;
  const cfg={x:300,y:500,minX:0,maxX:320,minY:80,maxY:600,draggable:true,magnetic:true,revision:1};
  wxs.onConfig(cfg,null,owner);wxs.onTouchStart(floatingTouch(300,500),owner);
  for(let i=0;i<100;i++)wxs.onTouchMove(floatingTouch(300-i*10,500-i*10),owner);
  assert.equal(calls.length,0);assert.equal(state.x,0);assert.equal(state.y,80);
  wxs.onTouchEnd({},owner);assert.equal(calls.length,1);assert.equal(calls[0].name,'onDragFinish');assert.equal(calls[0].detail.side,'left');
  wxs.onTap({},owner);assert.equal(calls.length,1);
  wxs.onTouchStart(floatingTouch(0,80),owner);wxs.onTouchEnd({},owner);wxs.onTap({},owner);assert.equal(calls.at(-1).name,'onMainTap');
});

test('fab WXS cancels back, rejects multi-touch and honors disabled/reset config',()=>{
  const {wxs,owner,state,calls}=gestureRuntime('src/fab/fab.wxs');
  const cfg={x:300,y:400,minX:16,maxX:307,minY:80,maxY:600,draggable:true,magnetic:false,revision:1};
  wxs.onConfig(cfg,null,owner);wxs.onTouchStart(floatingTouch(300,400),owner);wxs.onTouchMove(floatingTouch(50,200),owner);wxs.onTouchCancel({},owner);assert.equal(state.x,300);assert.equal(state.y,400);assert.equal(calls.length,0);
  wxs.onTouchStart(floatingTouch(300,400),owner);wxs.onTouchMove({...floatingTouch(50,200),touches:[{identifier:1},{identifier:2}]},owner);assert.equal(state.dragging,false);
  wxs.onConfig({...cfg,draggable:false,revision:2},cfg,owner);wxs.onTouchStart(floatingTouch(300,400),owner);assert.equal(state.dragging,false);wxs.onTap({},owner);assert.equal(calls.at(-1).name,'onMainTap');
});

test('panel WXS initializes from full config and supports damping, slow snapping and release momentum',()=>{
  const {wxs,owner,state,styles,calls}=gestureRuntime('src/floating-panel/panel.wxs');
  const cfg={anchors:[100,360,600],height:100,maxHeight:600,headerHeight:30,safeBottom:20,contentDraggable:false,revision:1};
  wxs.onConfig(cfg,null,owner);assert.match(styles[0].style.transform,/500px/);assert.equal(styles[1].style.height,'50px');
  wxs.onTouchStart(floatingTouch(0,500,0),owner);wxs.onTouchMove(floatingTouch(0,-100,1000),owner);assert.equal(state.height,625);assert.equal(calls.length,0);wxs.onTouchEnd({timeStamp:1200},owner);assert.equal(state.height,600);
  wxs.onConfig(cfg,null,owner);wxs.onTouchStart(floatingTouch(0,500,0),owner);wxs.onTouchMove(floatingTouch(0,350,1000),owner);wxs.onTouchEnd({timeStamp:1200},owner);assert.equal(state.height,360);
  wxs.onConfig(cfg,null,owner);wxs.onTouchStart(floatingTouch(0,500,0),owner);wxs.onTouchMove(floatingTouch(0,380,60),owner);wxs.onTouchEnd({timeStamp:65},owner);assert.equal(state.height,360);
  wxs.onConfig(cfg,null,owner);wxs.onTouchStart(floatingTouch(0,100,0),owner);wxs.onTouchMove(floatingTouch(0,300,1000),owner);assert.equal(state.height,50);wxs.onTouchCancel({},owner);assert.equal(state.height,100);
});

test('panel WXS yields to content scroll and horizontal gestures while external config interrupts drag',()=>{
  const {wxs,owner,state,calls}=gestureRuntime('src/floating-panel/panel.wxs');
  const cfg={anchors:[100,360,600],height:600,maxHeight:600,headerHeight:30,safeBottom:0,contentDraggable:true,revision:1};
  wxs.onConfig(cfg,null,owner);wxs.onScroll({detail:{scrollTop:50}},owner);
  wxs.onTouchStart(floatingTouch(0,400,0,true),owner);wxs.onTouchMove(floatingTouch(0,300,100,true),owner);assert.equal(state.direction,'scroll');wxs.onTouchEnd({},owner);assert.equal(calls.length,0);
  wxs.onTouchStart(floatingTouch(0,200,0,true),owner);wxs.onTouchMove(floatingTouch(0,300,100,true),owner);assert.equal(state.direction,'scroll');
  wxs.onScroll({detail:{scrollTop:0}},owner);wxs.onTouchStart(floatingTouch(0,200,0,true),owner);assert.equal(wxs.onTouchMove(floatingTouch(0,300,100,true),owner),false);assert.equal(state.height,500);
  wxs.onConfig({...cfg,height:360,revision:2},cfg,owner);wxs.onTouchEnd({timeStamp:110},owner);assert.equal(calls.length,0);assert.equal(state.height,360);
  wxs.onTouchStart(floatingTouch(0,200,0,true),owner);wxs.onTouchMove(floatingTouch(50,205,100,true),owner);assert.equal(state.direction,'scroll');
});

test('floating panel command updates full visual config even before first gesture and ignores stale settles',()=>{
  const r=runtime('floating-panel/index.ts'),p=r.instance,events=[];p.$emit=(name,detail)=>events.push({name,detail});r.spec.lifetimes.attached.call(p);
  p.setHeight(360);assert.equal(p.data.currentHeight,360);assert.equal(p.data.initTranslateY,240);assert.equal(p.data.gesture.maxHeight,600);
  p.setHeight(360);assert.equal(events.length,1);p.setHeight(NaN);assert.equal(events.length,1);
  p.onAnchorSettled({height:600,revision:p.data.gesture.revision-1});assert.equal(p.data.currentHeight,360);
  p._syncAnchors([120,580,360,360],900);assert.equal(p.data.currentHeight,580);assert.deepEqual(Array.from(p.data.sortedAnchors),[120,360,580]);
  r.spec.lifetimes.detached.call(p);p.setHeight(120);assert.equal(p.data.currentHeight,580);
});

test('fab native zero margins, stale drag rejection, resize cleanup and disabled actions',()=>{
  let resize,removed;const r=runtime('fab/index.ts',{getWindowInfo:()=>({windowWidth:375,windowHeight:667}),onWindowResize:fn=>resize=fn,offWindowResize:fn=>removed=fn});const f=r.instance,events=[];f.$emit=(name,detail)=>events.push({name,detail});f.data.gap=0;f.data.bottom=0;r.spec.lifetimes.attached.call(f);
  assert.equal(f.data.gesture.minX,0);assert.ok(f.data.initY<=f.data.gesture.maxY);assert.equal(typeof resize,'function');
  f.data.actions=[{icon:'x',disabled:true},{icon:'plus',value:'new'}];f.onActionTap({currentTarget:{dataset:{index:0}}});assert.equal(events.length,0);f.onActionTap({currentTarget:{dataset:{index:1}}});assert.equal(events[0].name,'select');
  const before=f.data.initX;f.onDragFinish({x:0,y:100,side:'left',revision:0});assert.equal(f.data.initX,before);
  f.onDragFinish({x:0,y:100,side:'left',revision:f.data.gesture.revision});assert.equal(f.data.initX,0);assert.equal(f.data.side,'left');
  r.spec.lifetimes.detached.call(f);assert.equal(removed,resize);f.onMainTap();assert.equal(events.length,2);
});

test('share sheet normalizes single/multi rows, ignores disabled taps and emits one controlled close request',()=>{
  const r=runtime('share-sheet/index.ts'),s=r.instance,events=[];s.$emit=(name,detail)=>events.push({name,detail});r.spec.lifetimes.attached.call(s);
  s._normalizeOptions([{name:'微信好友',icon:'message-circle',openType:'share'},{name:'禁用',icon:'x',disabled:true},null]);
  assert.equal(s.data.rows.length,1);assert.equal(s.data.rows[0].length,2);s.data.visible=true;
  s.onSelect({currentTarget:{dataset:{row:0,index:1}}});assert.equal(events.length,0);
  s.onSelect({currentTarget:{dataset:{row:0,index:0}}});s.onCancel();s.onPopupVisibleChange({detail:{visible:false}});
  assert.deepEqual(events.map(e=>e.name),['select','close','visible-change']);assert.equal(events[0].detail.option.openType,'share');assert.equal(s.data.visible,true);
  r.spec.observers.visible.call(s,true);s.onCancel();assert.equal(events.filter(e=>e.name==='cancel').length,1);
  s._normalizeOptions([[{name:'首行',icon:'plus'}],null,[{name:'次行',icon:'x'}]]);assert.equal(s.data.rows.length,2);
  r.spec.lifetimes.detached.call(s);s.onCancel();assert.equal(events.length,6);
});

function watermarkCanvasMock() {
  const paints=[],images=[],canvases=[];
  const ctx={scale:(...args)=>paints.push(['scale',...args]),clearRect(){},translate:(...args)=>paints.push(['translate',...args]),rotate:v=>paints.push(['rotate',v]),fillText:(...args)=>paints.push(['text',...args]),drawImage:(...args)=>paints.push(['image',...args])};
  const createOffscreenCanvas=options=>{const canvas={getContext:()=>ctx,createImage:()=>{const img={};images.push(img);return img;},toDataURL:()=> 'data:image/png;base64,dGVzdA=='};canvases.push({canvas,options});return canvas;};
  return {paints,images,canvases,createOffscreenCanvas};
}

test('watermark normalizes zero values, bounds allocations and draws multiple lines on a DPR-scaled tile',()=>{
  const helper=runtime('common/utils/watermark.ts').exports;
  const cfg=helper.watermarkConfig({content:[0,'Maple'],width:Infinity,height:64,gapX:0,gapY:0,rotate:0,fontSize:14,fontColor:'#888'},99);
  assert.equal(cfg.tileW,120);assert.equal(cfg.tileH,64);assert.equal(cfg.dpr,2);assert.equal(cfg.rotate,0);assert.equal(cfg.lines[0],'0');
  const huge=helper.watermarkConfig({content:Array(100).fill('a'),width:1e9,height:1e9,gapX:1e9,gapY:1e9,rotate:NaN,fontSize:1e9,fontColor:''});
  assert.equal(huge.tileW,2048);assert.equal(huge.lines.length,32);assert.equal(helper.watermarkOpacity(-1),0);assert.equal(helper.watermarkOpacity(Infinity),1);
  const mock=watermarkCanvasMock(),r=runtime('watermark/index.ts',mock),w=r.instance;
  w.data.content=['Maple','Weapp'];w.data.gapX=0;w.data.gapY=0;w.data.rotate=0;w.$emit=()=>{};r.spec.lifetimes.attached.call(w);assert.equal(mock.canvases.length,0);r.spec.lifetimes.ready.call(w);
  assert.equal(mock.canvases.length,1);assert.equal(mock.canvases[0].options.width,240);assert.equal(w.data.bgSize,'120px 64px');assert.match(w.data.bgImage,/data:image\/png/);assert.equal(mock.paints.filter(p=>p[0]==='text').length,2);assert.equal(mock.paints.find(p=>p[0]==='rotate')[1],0);
});

test('watermark coalesces property updates and discards stale image callbacks after text change and detach',()=>{
  const mock=watermarkCanvasMock(),ticks=[],r=runtime('watermark/index.ts',{...mock,nextTick:fn=>ticks.push(fn)}),w=r.instance;w.$emit=()=>{};w.data.image='old.png';r.spec.lifetimes.attached.call(w);r.spec.lifetimes.ready.call(w);const oldLoad=mock.images[0].onload;
  w.data.image='';w.data.content='新水印';w._scheduleRender();w._scheduleRender();assert.equal(ticks.length,1);oldLoad();assert.equal(mock.paints.filter(p=>p[0]==='image').length,0);ticks.shift()();assert.match(w.data.bgImage,/data:image/);
  w.data.image='new.png';w._renderWatermark();const latestLoad=mock.images.at(-1).onload;r.spec.lifetimes.detached.call(w);const count=r.patches.length;latestLoad();w._renderWatermark();assert.equal(r.patches.length,count);
});

test('watermark image priority, failure cleanup and unsupported canvas paths do not retain stale output',()=>{
  const mock=watermarkCanvasMock(),r=runtime('watermark/index.ts',mock),w=r.instance,events=[];w.$emit=(name,detail)=>events.push({name,detail});w.data.content='文字';w.data.image='logo.png';r.spec.lifetimes.attached.call(w);r.spec.lifetimes.ready.call(w);assert.equal(mock.paints.filter(p=>p[0]==='text').length,0);mock.images[0].onload();assert.equal(mock.paints.filter(p=>p[0]==='image').length,1);assert.ok(w.data.bgImage);
  w._renderWatermark();assert.equal(w.data.bgImage,'');mock.images[1].onerror();assert.equal(events[0].detail.code,'image-load-failed');assert.equal(w.data.bgImage,'');
  const unsupported=runtime('watermark/index.ts');unsupported.instance.$emit=(name,detail)=>events.push({name,detail});unsupported.instance.data.content='test';unsupported.spec.lifetimes.attached.call(unsupported.instance);unsupported.spec.lifetimes.ready.call(unsupported.instance);assert.equal(events.at(-1).detail.code,'unsupported');
});

test('watermark export falls back to native temp export and deletes only its own file after reading',()=>{
  let exportOptions,readOptions,removed;const {exportWatermarkCanvas}=runtime('watermark/export.ts',{canvasToTempFilePath:options=>exportOptions=options,getFileSystemManager:()=>({readFile:options=>readOptions=options,unlink:options=>removed=options.filePath})}).exports;
  let result,failed=false;exportWatermarkCanvas({toDataURL:()=>{throw Error('not supported')}},url=>result=url,()=>failed=true);
  exportOptions.success({tempFilePath:'/tmp/generated-only.png'});assert.equal(readOptions.filePath,'/tmp/generated-only.png');readOptions.success({data:'dGVzdA=='});assert.equal(result,'data:image/png;base64,dGVzdA==');assert.equal(removed,'/tmp/generated-only.png');assert.equal(failed,false);
  const failing=runtime('watermark/export.ts',{canvasToTempFilePath:options=>options.fail()}).exports;failing.exportWatermarkCanvas({},()=>assert.fail('unexpected success'),()=>failed=true);assert.equal(failed,true);
});

test('watermark native export completion after detach still cleans temp file without mutating component',()=>{
  const mock=watermarkCanvasMock();let exportOptions,removed;
  const r=runtime('watermark/index.ts',{createOffscreenCanvas:options=>{const canvas=mock.createOffscreenCanvas(options);delete canvas.toDataURL;return canvas;},canvasToTempFilePath:options=>exportOptions=options,getFileSystemManager:()=>({readFile:options=>options.success({data:'dGVzdA=='}),unlink:options=>removed=options.filePath})});
  const w=r.instance;w.data.content='test';w.$emit=()=>assert.fail('unexpected event');r.spec.lifetimes.attached.call(w);r.spec.lifetimes.ready.call(w);r.spec.lifetimes.detached.call(w);const count=r.patches.length;exportOptions.success({tempFilePath:'/tmp/generated-by-watermark.png'});assert.equal(removed,'/tmp/generated-by-watermark.png');assert.equal(r.patches.length,count);
});

test('watermark rejects oversized exports before sending image data through setData',()=>{
  const mock=watermarkCanvasMock(),events=[];
  const r=runtime('watermark/index.ts',{createOffscreenCanvas:options=>{const canvas=mock.createOffscreenCanvas(options);canvas.toDataURL=()=>`data:image/png;base64,${'a'.repeat(900001)}`;return canvas;}});
  r.instance.data.content='test';r.instance.$emit=(name,detail)=>events.push({name,detail});r.spec.lifetimes.attached.call(r.instance);r.spec.lifetimes.ready.call(r.instance);assert.equal(r.instance.data.bgImage,'');assert.equal(events[0].detail.code,'export-too-large');assert.equal(r.patches.some(p=>p.bgImage?.length>900000),false);
});

test('batch A code input retries native focus, accepts intervening native blur and cancels pending retries',()=>{
  const ticks=[],r=runtime('code-input/index.ts',{nextTick:fn=>ticks.push(fn)}),f=r.instance,events=[];f.$emit=name=>events.push(name);r.spec.lifetimes.attached.call(f);f.onBoxTap();f.onFocus();assert.equal(events.filter(n=>n==='focus').length,1);
  f.onBoxTap();assert.equal(f.data.nativeFocus,false);f.onBlur();assert.equal(f.data.focused,true);ticks.shift()();assert.equal(f.data.nativeFocus,true);f.onFocus();assert.equal(events.filter(n=>n==='focus').length,1);
  f.onBoxTap();ticks.shift()();f.onBlur();assert.equal(f.data.nativeFocus,true);f.onFocus();assert.equal(f.data.focused,true);
  f.onBoxTap();f.onConfirm();ticks.shift()();assert.equal(f.data.nativeFocus,false);f.onFocus();assert.equal(f.data.focused,false);
  f.focus();f.onBoxTap();r.spec.lifetimes.detached.call(f);const patches=r.patches.length;ticks.shift()();assert.equal(r.patches.length,patches);
  const {codeCells}=runtime('common/utils/code-input.ts').exports;assert.equal(codeCells('1234',4,true,true,false,'',0).some(c=>c.active),false);
});

test('batch A cursor color resolves component tokens and text color while explicit cursorColor remains highest priority',()=>{
  const spec=runtime('common/behaviors/cursor-color.ts').exports.cursorColorBehavior;
  const field={data:{...spec.data,cursorColor:'',caretToken:'--m-input-caret-color',customStyle:'--m-text-primary: #123456; --m-input-caret-color: var(--m-text-primary);'},...spec.methods,setData(p){Object.assign(this.data,p);}};
  field.syncCursorColor();assert.equal(field.data.resolvedCursorColor,'#123456');field.data.cursorColor='#abcdef';field.syncCursorColor();assert.equal(field.data.resolvedCursorColor,'#abcdef');field.data.cursorColor='';field.data.customStyle='--m-input-caret-color: var(--m-input-caret-color); --m-text-primary: #111111';field.syncCursorColor();assert.equal(field.data.resolvedCursorColor,'#111111');
});

test('batch A cascader keeps every level rendered, supports swipe and drops stale pane selections',()=>{
  const r=runtime('cascader/index.ts'),c=r.instance;c.$emit=()=>{};c.data.visible=true;c.data.options=[{label:'浙江',value:'zj',children:[{label:'杭州',value:'hz',children:[{label:'西湖',value:'xh'}]}]}];r.spec.observers.visible.call(c,true);c.onOptionTap({currentTarget:{dataset:{index:0,tab:0}}});assert.equal(c.data.levels.length,2);assert.equal(c.data.levels[0].options[0].selected,true);c.onSwiperChange({detail:{current:0,source:'touch'}});assert.equal(c.data.activeTab,0);c.onOptionTap({currentTarget:{dataset:{index:0,tab:1}}});assert.equal(c.data.selectedPath.length,1);c.onSwiperChange({detail:{current:1,source:'autoplay'}});assert.equal(c.data.activeTab,0);c.onSwiperChange({detail:{current:99,source:'touch'}});assert.equal(c.data.activeTab,0);
  const behavior=runtime('common/behaviors/selector-theme.ts').exports.selectorThemeBehavior;const host={data:{theme:'step',themeVars:null,colorScheme:''},...behavior.methods,setData(p){Object.assign(this.data,p);}};host.syncSelectorTheme();assert.equal(host.data.portalTheme,'light');host.data.colorScheme='dark';host.syncSelectorTheme();assert.equal(host.data.portalTheme,'dark');host.data.colorScheme='';host.data.theme='dark';host.syncSelectorTheme();assert.equal(host.data.portalTheme,'dark');
});

test('batch A native full-form controller blocks disabled updates, caps attachments and separates clear from reset',async()=>{
  const context={exports:{},require:()=>({Toast:{info(){}}})};vm.runInNewContext(ts.transpileModule(readFileSync('example/pages/detail/form-demo.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,context);
  const {formDemoData,formDemoMethods}=context.exports;let cleared=0;
  const page={data:structuredClone(formDemoData),...formDemoMethods,selectComponent:()=>({clearValidate(){cleared++;},validateField:async()=>null,validate:async()=>({valid:true,errors:[]})}),setData(patch){for(const [key,value]of Object.entries(patch)){if(key.startsWith('demoForm.'))this.data.demoForm[key.slice(9)]=value;else this.data[key]=value;}}};
  page.onDemoField({currentTarget:{dataset:{field:'username'}},detail:{value:'张三'}});assert.equal(page.data.demoForm.username,'张三');page.onDemoClear();assert.equal(page.data.demoForm.username,'张三');assert.equal(cleared,1);
  page.onDemoFilesAdd({detail:{files:[1,2,3,4].map(n=>({url:`local${n}`}))}});assert.equal(page.data.demoForm.files.length,3);page.onDemoFilesRemove({detail:{index:1}});assert.equal(page.data.demoForm.files.length,2);
  page.data.demoCityVisible=true;page.onDemoDisabled({detail:{value:true}});assert.equal(page.data.demoCityVisible,false);page.onDemoField({currentTarget:{dataset:{field:'username'}},detail:{value:'不应改变'}});assert.equal(page.data.demoForm.username,'张三');page.onDemoOpen({currentTarget:{dataset:{key:'demoRegionVisible'}}});assert.equal(page.data.demoRegionVisible,false);
  page.onDemoReset();assert.equal(page.data.demoForm.username,'');assert.equal(page.data.demoForm.files.length,0);assert.equal(page.data.demoForm.count,1);
});

test('batch B scroll link debounces manual scrolling, protects click navigation and activates short final sections',()=>{
  const timers=new Map();let serial=0;const selected=[];
  const {createScrollLink}=runtime('../example/pages/shared/scroll-link.ts',{}, {setTimeout:fn=>{timers.set(++serial,fn);return serial;},clearTimeout:id=>timers.delete(id)}).exports;
  const link=createScrollLink(index=>selected.push(index));link.geometry([0,200,400,600,800],300);
  link.scroll(210,1100);link.scroll(410,1100);assert.equal(timers.size,1);const pending=[...timers.values()][0];link.tap();pending();assert.equal(selected.length,0);link.scroll(0,1100);assert.equal(timers.size,1);link.release();assert.equal(timers.size,0);
  link.scroll(795,1100);[...timers.values()][0]();assert.equal(selected.at(-1),4);link.scroll(590,1100);const latest=[...timers.values()].at(-1);latest();assert.equal(selected.at(-1),3);
  link.scroll(100,1100);const detached=[...timers.values()].at(-1);link.dispose();detached();assert.equal(selected.length,2);
});

test('batch B index-list groups expose current sticky title, item events and bottom alignment with the canonical entry',async()=>{
  const r=runtime('index-list/index.ts'),i=r.instance,events=[];i.$emit=(name,detail)=>events.push({name,detail});i.getRelationNodes=()=>[];i.$rect=async selector=>({top:50,height:300});i.$allRect=async()=>[{top:50,height:200},{top:250,height:50}];i.data.groups=[{index:'A',title:'城市 A',items:[{label:'安庆',value:0}]},{index:'B',title:'城市 B',items:[{label:'北京'}]},{index:'A',items:[]}];r.spec.lifetimes.attached.call(i);await new Promise(setImmediate);
  assert.equal(i.data.renderGroups.length,2);assert.equal(i.data.activeTitle,'城市 A');assert.equal(i.data.tailHeight,250);
  i.onScroll({detail:{scrollTop:201}});assert.equal(i.data.activeTitle,'城市 B');assert.equal(events[0].name,'change');i.onItemTap({currentTarget:{dataset:{group:0,item:0}}});assert.equal(events[1].detail.item.value,0);assert.equal(events[1].detail.item.id,undefined);
  i.data.groups=[{index:'B',title:'更新标题',items:[]}];r.spec.observers['groups, indexList'].call(i);assert.equal(i.data.activeTitle,'更新标题');r.spec.lifetimes.detached.call(i);await new Promise(setImmediate);
  assert.equal(existsSync('src/indexes'),false);assert.equal(existsSync('src/indexes-anchor'),false);const {componentInventory}=await import('../component-inventory.mjs');const inventory=await componentInventory();assert(inventory.components.some(component=>component.id==='index-list'));assert(!inventory.components.some(component=>component.id==='indexes'));
});

test('batch B side bar centers the active child using scoped measurements and cancels detached work',async()=>{
  const r=runtime('side-bar/index.ts'),s=r.instance;const children=[0,1,2].map(value=>({data:{value},updateState(){},$rect:async()=>({top:value*100+20,height:50})}));s.getRelationNodes=()=>children;s.$rect=async()=>({top:20,height:100});s.data.value=2;r.spec.lifetimes.attached.call(s);s.updateChildren();await new Promise(setImmediate);assert.equal(s.data.scrollTop,175);assert.equal(s.data.scrollIntoViewId,'m-side-bar-item-2');let resolve;s.$rect=()=>new Promise(done=>resolve=done);s.data.value=1;s.updateChildren();r.spec.lifetimes.detached.call(s);const patches=r.patches.length;resolve({top:20,height:100});await new Promise(setImmediate);assert.equal(r.patches.length,patches);
});

test('batch B clearing an active side item invalidates its pending scroll measurement',async()=>{
  const r=runtime('side-bar/index.ts'),s=r.instance;let resolve;
  s.getRelationNodes=()=>[{data:{value:0},updateState(){},$rect:async()=>({top:200,height:50})}];s.$rect=()=>new Promise(done=>resolve=done);r.spec.lifetimes.attached.call(s);s.updateChildren();s.data.value='missing';s.updateChildren();resolve({top:0,height:100});await new Promise(setImmediate);assert.equal(s.data.scrollTop,0);assert.equal(s.data.scrollIntoViewId,'');r.spec.lifetimes.detached.call(s);
});

test('code input sizes expose independent overrides and optimistic touch retains one native-confirmed focus event',()=>{
 let now=1000;const timers=new Map();let serial=0;
 const r=runtime('code-input/index.ts',{}, {Date:{now:()=>now},setTimeout:(fn,delay)=>{timers.set(++serial,{fn,delay});return serial;},clearTimeout:id=>timers.delete(id)}),f=r.instance,events=[];f.$emit=name=>events.push(name);r.spec.lifetimes.attached.call(f);f.data.size='small';f.data.itemWidth=72;f.data.itemHeight='80rpx';f.data.fontSize=30;f.data.radius=0;f._render();assert.equal(f.data.resolvedSize,'small');assert.match(f.data.cellStyle,/--m-code-input-item-width:72rpx/);assert.match(f.data.cellStyle,/--m-code-input-height:80rpx/);assert.match(f.data.cellStyle,/--m-code-input-radius:0rpx/);
 f.onBoxTouchStart();assert.equal(f.data.focused,true);assert.equal(f.data.nativeFocus,false);assert.equal(events.length,0);f.onBoxTap();f.onFocus();f.onFocus();assert.equal(events.filter(name=>name==='focus').length,1);f.onBlur();assert.equal(f.data.focused,true);const guard=[...timers.values()].find(timer=>timer.delay===120);assert.ok(guard);now+=120;for(const [id,timer]of timers)if(timer===guard)timers.delete(id);guard.fn();assert.equal(f.data.focused,false);assert.equal(events.filter(name=>name==='blur').length,1);
 f.onBoxTouchStart();r.spec.lifetimes.detached.call(f);assert.equal(timers.size,0);
});

test('four-section form cancels asynchronous name validation on reset or unload and reports a current rejection',async()=>{
 const timers=[],events=[];const context={exports:{},require:()=>({Toast:{info(){}}}),setTimeout:fn=>{timers.push(fn);return timers.length;}};
 vm.runInNewContext(ts.transpileModule(readFileSync('example/pages/detail/form-demo.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText,context);
 const {formDemoData,formDemoMethods,disposeFormDemo}=context.exports;
 const page={data:structuredClone(formDemoData),...formDemoMethods,setData(patch){for(const [key,value]of Object.entries(patch)){if(key.startsWith('demoForm.'))this.data.demoForm[key.slice(9)]=value;else this.data[key]=value;}},selectComponent:selector=>selector==='#demo-form'?{validate:async()=>({valid:true,errors:[]}),clearValidate(){}}:{setValidateState:(...args)=>events.push(args),scrollIntoView(){}}};
 page.data.demoForm.username='已存在';let pending=page.onDemoSubmit();await new Promise(setImmediate);assert.equal(page.data.demoSubmitting,true);page.onDemoReset();timers.shift()();await pending;assert.equal(events.length,0);assert.equal(page.data.demoSubmitting,false);
 page.data.demoForm.username='已存在';pending=page.onDemoSubmit();await new Promise(setImmediate);timers.shift()();await pending;assert.equal(events.length,1);assert.match(page.data.demoFormMessage,/姓名已存在/);
 pending=page.onDemoSubmit();await new Promise(setImmediate);disposeFormDemo(page);timers.shift()();await pending;assert.equal(events.length,1);
});

test('native choice picker validates actual values and preserves resets without index-based native picker events',()=>{
 const {choiceDemoData,choiceDemoMethods}=runtime('../example/pages/detail/choice-demo.ts').exports;
 const page={data:{...choiceDemoData,codeLength:6,codeLengths:[4,6,8],codeValue:'123456'},...choiceDemoMethods,setData(p){Object.assign(this.data,p);}};
 page.onChoiceOpen({currentTarget:{dataset:{key:'codeLength'}}});assert.equal(page.data.choiceColumns[2].value,8);page.onChoiceConfirm({detail:{value:[8]}});assert.equal(page.data.codeLength,8);assert.equal(page.data.codeValue,'');assert.equal(page.data.choiceVisible,false);
 page.onChoiceOpen({currentTarget:{dataset:{key:'codeLength'}}});page.onChoiceConfirm({detail:{value:[100]}});assert.equal(page.data.codeLength,8);
});

test('visual round 6 defaults to plain masks and accepts new popup close aliases without losing legacy values', () => {
  for (const name of ['popup','page-sheet']) {
    const r = runtime(`${name}/index.ts`);
    assert.equal(r.instance.data.overlayBlur, false);
  }
  const r = runtime('popup/index.ts'), x = r.instance;
  x.data.showClose = true; x.data.closeBtnPosition = 'bottom-center'; x._syncCloseOptions();
  assert.equal(x.data.resolvedShowClose, true); assert.equal(x.data.resolvedClosePosition, 'bottom-center');
  x.data.closePosition = 'top-right'; x.data.closeable = true; x._syncCloseOptions();
  assert.equal(x.data.resolvedClosePosition, 'top-right');
});

test('visual round 6 keeps image/icon defaults outside native slots and puts the result heading first', () => {
  for (const name of ['empty','result']) {
    const view = readFileSync(`src/${name}/index.wxml`, 'utf8');
    assert.doesNotMatch(view, /<slot\b[^>]*(?<!\/)>[\s\S]*?<m-icon/);
  }
  const page = readFileSync('example/pages/detail/index.wxml','utf8');
  assert.ok(page.indexOf('class="ud-header"') < page.indexOf("comp === 'result'"));
  assert.match(readFileSync('src/page-sheet/index.wxml','utf8'), /-webkit-backdrop-filter/);
});


test("lightweight scroll-list enforces single-axis indicators, forwards edges and repeats programmatic scrolling", () => {
  const r = runtime('scroll-list/index.ts'), i = r.instance, events = [];
  i.$emit = (name, detail) => events.push({name, detail});
  const sync = (direction, indicator) => {
    Object.assign(i.data, {direction, indicator});
    r.spec.observers['direction, indicator, height, width'].call(i, direction, indicator, 360, '100%');
  };
  assert.equal(i.data.direction, 'vertical');
  sync('vertical', true);
  assert.equal(i.data.showIndicatorBar, false);
  assert.equal(i.data.computedHeight, '360rpx');
  i.onScrollToUpper(); i.onScrollToLower();
  assert.deepEqual(events.map(e=>e.name), ['top','upper','bottom','lower']);
  events.length = 0;
  sync('horizontal', true);
  assert.equal(i.data.showIndicatorBar, true);
  i.onScrollToUpper(); i.onScrollToLower();
  assert.deepEqual(events.map(e=>e.name), ['left','upper','right','lower']);
  sync('horizontal', false);
  assert.equal(i.data.showIndicatorBar, false);
  i.scrollTo(60); assert.equal(i.data.innerScrollLeft, 60);
  i.scrollTo(60); assert.notEqual(i.data.innerScrollLeft, 60);
  i.scrollToStart(); assert.equal(i.data.innerScrollLeft, 0);
  i.scrollToStart(); assert.notEqual(i.data.innerScrollLeft, 0);
  sync('vertical', true);
  i.scrollTo(Infinity); assert(Number.isFinite(i.data.innerScrollTop));
  const patches = r.patches.length;
  i.onScroll({scrollTop: 24});
  assert.equal(r.patches.length, patches);
  assert.equal(events.at(-1).detail.scrollTop, 24);
});

test("scroll-list WXS forwards each scroll once, clamps indicator edges and resets non-overflow content", () => {
  const context = {module: {exports: {}}};
  vm.runInNewContext(readFileSync('src/scroll-list/index.wxs','utf8'), context);
  const styles = [], calls = [];
  const owner = {callMethod: (name, detail) => calls.push({name, detail}), selectComponent: () => ({setStyle: style => styles.push(style.transform)})};
  const dataset = {direction: 'horizontal', showIndicator: true, containerWidth: 100, trackWidth: 80, barWidth: 32};
  const scroll = (scrollLeft, scrollWidth = 300) => context.module.exports.onScroll({detail:{scrollLeft, scrollWidth}, currentTarget:{dataset}},owner);
  scroll(100); scroll(-10); scroll(400); scroll(0, 80);
  assert.deepEqual(styles, ['translate3d(24.00rpx, 0, 0)','translate3d(0.00rpx, 0, 0)','translate3d(48.00rpx, 0, 0)','translate3d(0.00rpx, 0, 0)']);
  dataset.direction = 'vertical'; scroll(100);
  dataset.direction = 'horizontal'; dataset.showIndicator = false; scroll(100);
  assert.equal(styles.length,4); assert.equal(calls.length,6);
  const template = readFileSync('src/scroll-list/index.wxml','utf8');
  assert.equal((template.match(/bind(?::)?scroll=/g)||[]).length,1);
});

test("scroll-list drops pending measurements after detach", async () => {
  const r = runtime('scroll-list/index.ts'), i = r.instance;
  let finish;
  i.createSelectorQuery = () => ({select(){return this;},boundingClientRect(callback){finish=callback;return this;},exec(){}});
  r.spec.lifetimes.attached.call(i);
  i.data.showIndicatorBar = true;
  const pending = i.measureContainer();
  r.spec.lifetimes.detached.call(i);
  const count = r.patches.length;
  finish({width:320}); await pending;
  assert.equal(r.patches.length,count);
});


test("paging-list supports refresh-only and load-only modes independently", () => {
  const r = runtime('paging-list/index.ts'), i = r.instance, events = [];
  i.$emit = (name, detail) => { events.push({name,detail}); if (name === 'refresh') i.data.refreshing = true; };
  r.spec.lifetimes.attached.call(i);
  i.data.loadable = false;
  i.onScrollToLower(); i.onLoadMoreTap();
  i.data.loadStatus = 'error'; i.onRetry();
  assert.equal(events.length,0);
  i.onRefresherRefresh();
  assert.equal(events.length,1); assert.equal(events[0].name,'refresh');
  r.spec.lifetimes.detached.call(i);
  const loading = runtime('paging-list/index.ts'), j = loading.instance;
  j.$emit = name => events.push({name});
  j.data.refreshable = false; j.data.loadable = true;
  loading.spec.lifetimes.attached.call(j);
  j.onRefresherRefresh(); assert.equal(events.length,1);
  j.onScrollToLower(); assert.equal(events.at(-1).name,'load');
  loading.spec.lifetimes.detached.call(j);
});
