import { SuperComponent } from "../common/super-component";
import { addUnit } from "../common/utils/validator";
import {
  codeLength,
  formatCodeValue,
  codeCells,
} from "../common/utils/code-input";
export type {
  MCodeInputFormatter,
  MCodeInputStatus,
  MCodeInputVariant,
} from "../common/utils/code-input";
export type MCodeInputSize = "small" | "medium" | "large";
const states = new WeakMap<
  object,
  {
    pending: string[];
    focusRevision: number;
    refocusing: boolean;
    focusEmitted: boolean;
    tapAt: number;
    timer?: ReturnType<typeof setTimeout>;
    blurTimer?: ReturnType<typeof setTimeout>;
  }
>();
SuperComponent({
  externalClasses: ["m-class-cell", "m-class-separator"],
  properties: {
    size: { type: String, value: "medium" },
    itemWidth: { type: null, value: "" },
    itemHeight: { type: null, value: "" },
    fontSize: { type: null, value: "" },
    radius: { type: null, value: "" },
    value: { type: String, value: "" },
    length: { type: Number, value: 6 },
    variant: { type: String, value: "outlined" },
    formatter: { type: String, value: "none" },
    mask: { type: null, value: false },
    status: { type: String, value: "default" },
    disabled: { type: Boolean, value: false },
    gutter: { type: null, value: "16rpx" },
    separator: { type: String, value: "" },
    separatorPosition: { type: Number, value: 0 },
    autoFocus: { type: Boolean, value: false },
    useSystemKeyboard: { type: Boolean, value: true },
    inputType: { type: String, value: "" },
  },
  data: {
    cellStyle: "",
    resolvedSize: "medium",
    innerValue: "",
    focused: false,
    nativeFocus: false,
    cells: codeCells("", 6, false, false, false, "", 0),
    computedGutter: "16rpx",
    resolvedInputType: "text",
    resolvedLength: 6,
    compact: false,
  },
  observers: {
    value(value: string) {
      const state = states.get(this);
      if (!state) return;
      const index = state.pending.indexOf(value);
      if (index >= 0) {
        state.pending.splice(0, index + 1);
        if (state.pending.length) return;
      } else state.pending = [];
      this._accept(value, false, true);
    },
    "length, formatter"() {
      const state = states.get(this);
      if (state) state.pending = [];
      this._accept(this.data.innerValue, false, false);
    },
    "mask, separator, separatorPosition, focused, gutter, inputType, size, itemWidth, itemHeight, fontSize, radius"() {
      this._render();
    },
    disabled(value: boolean) {
      if (value) this.blur();
      this._render();
    },
    useSystemKeyboard() {
      if (!states.has(this)) return;
      this.blur();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, {
        pending: [],
        focusRevision: 0,
        refocusing: false,
        focusEmitted: false,
        tapAt: -Infinity,
      });
      this._accept(this.data.value, false, false);
      if (this.data.autoFocus && !this.data.disabled)
        wx.nextTick(() => {
          if (states.has(this)) this.focus();
        });
    },
    detached() {
      this._clearFocusTimers();
      states.delete(this);
    },
  },
  methods: {
    _render() {
      const length = codeLength(this.data.length),
        value = formatCodeValue(
          this.data.innerValue,
          this.data.formatter,
          length,
        );
      const parts: string[] = [];
      for (const [prop, token] of [
        ["itemWidth", "item-width"],
        ["itemHeight", "height"],
        ["fontSize", "font-size"],
        ["radius", "radius"],
      ] as const) {
        const value = addUnit(this.data[prop]);
        if (value) parts.push(`--m-code-input-${token}:${value}`);
      }
      this.setData({
        cellStyle: parts.join(";"),
        resolvedSize: ["small", "medium", "large"].includes(this.data.size)
          ? this.data.size
          : "medium",
        innerValue: value,
        resolvedLength: length,
        cells: codeCells(
          value,
          length,
          this.data.mask,
          this.data.focused,
          this.data.disabled,
          this.data.separator,
          this.data.separatorPosition,
        ),
        computedGutter: addUnit(this.data.gutter) || "16rpx",
        resolvedInputType:
          this.data.inputType ||
          (this.data.formatter === "number" ? "number" : "text"),
        compact: length > 6,
      });
    },
    _accept(raw: string, notify: boolean, complete: boolean) {
      const state = states.get(this),
        length = codeLength(this.data.length),
        next = formatCodeValue(raw, this.data.formatter, length),
        changed = next !== this.data.innerValue;
      this.setData({ innerValue: next });
      this._render();
      if (!state || !changed) return;
      if (notify) {
        state.pending.push(next);
        if (state.pending.length > 100) state.pending.shift();
        this.$emit("change", { value: next });
      }
      if (
        complete &&
        Array.from(next).length === length &&
        states.get(this) === state &&
        this.data.innerValue === next
      )
        this.$emit("complete", { value: next });
    },
    _clearFocusTimers() {
      const state = states.get(this);
      if (!state) return;
      if (state.timer !== undefined) clearTimeout(state.timer);
      if (state.blurTimer !== undefined) clearTimeout(state.blurTimer);
      state.timer = state.blurTimer = undefined;
    },
    _optimisticFocus() {
      const state = states.get(this);
      if (!state || this.data.disabled) return;
      state.tapAt = Date.now();
      this._clearFocusTimers();
      if (!this.data.focused) {
        this.setData({ focused: true });
        this._render();
      }
      state.timer = setTimeout(() => {
        if (states.get(this) === state) {
          state.timer = undefined;
          if (!state.focusEmitted || state.refocusing) this.blur();
        }
      }, 800);
    },
    onBoxTouchStart() {
      this._optimisticFocus();
    },
    _setFocus(focused: boolean) {
      const state = states.get(this);
      if (!state || (this.data.disabled && focused)) return;
      if (this.data.focused !== focused) {
        this.setData({ focused });
        this._render();
      }
      if (state.focusEmitted !== focused) {
        state.focusEmitted = focused;
        this.$emit(focused ? "focus" : "blur", { value: this.data.innerValue });
      }
    },
    focus() {
      if (!states.has(this) || this.data.disabled) return;
      if (this.data.useSystemKeyboard) {
        if (!this.data.nativeFocus) this.setData({ nativeFocus: true });
      } else this._setFocus(true);
    },
    blur() {
      if (!states.has(this)) return;
      const state = states.get(this)!;
      this._clearFocusTimers();
      state.focusRevision++;
      state.refocusing = false;
      if (this.data.nativeFocus) this.setData({ nativeFocus: false });
      this._setFocus(false);
    },
    onBoxTap() {
      const state = states.get(this);
      if (!state || this.data.disabled) return;
      this._optimisticFocus();
      if (!this.data.useSystemKeyboard || !this.data.nativeFocus) {
        this.focus();
        return;
      }
      const revision = ++state.focusRevision;
      state.refocusing = true;
      this.setData({ nativeFocus: false });
      wx.nextTick(() => {
        if (
          states.get(this) !== state ||
          state.focusRevision !== revision ||
          this.data.disabled ||
          !this.data.useSystemKeyboard
        )
          return;
        this.setData({ nativeFocus: true });
      });
    },
    onConfirm() {
      this.blur();
    },
    onInput(e: WechatMiniprogram.Input) {
      if (
        !states.has(this) ||
        this.data.disabled ||
        !this.data.useSystemKeyboard
      )
        return this.data.innerValue;
      this._accept(e.detail.value, true, true);
      return this.data.innerValue;
    },
    onFocus() {
      if (
        !states.has(this) ||
        this.data.disabled ||
        !this.data.useSystemKeyboard
      )
        return;
      if (!this.data.nativeFocus) return;
      this._clearFocusTimers();
      states.get(this)!.refocusing = false;
      this._setFocus(true);
    },
    onBlur() {
      const state = states.get(this);
      if (!state) return;
      if (state.refocusing) return;
      if (!state.focusEmitted && !this.data.focused) return;
      const delay = 120 - (Date.now() - state.tapAt);
      if (delay > 0) {
        if (state.blurTimer !== undefined) clearTimeout(state.blurTimer);
        state.blurTimer = setTimeout(() => {
          if (states.get(this) === state) {
            state.blurTimer = undefined;
            this.blur();
          }
        }, delay);
        return;
      }
      this.blur();
    },
  },
});
