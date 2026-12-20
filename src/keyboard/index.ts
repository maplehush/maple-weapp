import { SuperComponent } from "../common/super-component";
import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
import {
  DIGITS,
  PROVINCES,
  PLATE_ALNUM,
  shuffleDigits,
  keyboardInput,
} from "../common/utils/keyboard";
export type { MKeyboardType, MKeyboardLayout } from "../common/utils/keyboard";
interface KeyboardState {
  draft: string;
  pending: string[];
  opened: boolean;
  type: string;
  closeRequested: boolean;
}
const states = new WeakMap<object, KeyboardState>();
SuperComponent({
  behaviors: [selectorThemeBehavior],
  externalClasses: ["m-class-header", "m-class-key"],
  properties: {
    visible: { type: Boolean, value: false },
    value: { type: String, value: "" },
    type: { type: String, value: "number" },
    layout: { type: String, value: "compact" },
    title: { type: String, value: "" },
    confirmText: { type: String, value: "确认" },
    maxlength: { type: Number, value: -1 },
    overlay: { type: Boolean, value: false },
    closeOnOverlayClick: { type: Boolean, value: true },
    haptics: { type: Boolean, value: true },
    showSafeBadge: { type: Boolean, value: false },
  },
  data: {
    digits: DIGITS.slice(),
    plateMode: "province" as "province" | "alnum",
    provinces: PROVINCES,
    plateAlnum: PLATE_ALNUM,
    extraKey: "",
  },
  observers: {
    "visible, type"() {
      this._syncKeyboard();
    },
    value(value: string) {
      const state = states.get(this);
      if (!state) return;
      const index = state.pending.indexOf(value);
      if (index >= 0) {
        state.pending.splice(0, index + 1);
        if (!state.pending.length) state.draft = value;
      } else {
        state.draft = value;
        state.pending = [];
        if (this.data.type === "plate")
          this.setData({ plateMode: value ? "alnum" : "province" });
      }
    },
  },
  lifetimes: {
    attached() {
      states.set(this, {
        draft: this.data.value,
        pending: [],
        opened: false,
        type: "",
        closeRequested: false,
      });
      this._syncKeyboard();
    },
    detached() {
      states.delete(this);
    },
  },
  methods: {
    _syncKeyboard() {
      const state = states.get(this);
      if (!state) return;
      const opening = this.data.visible && !state.opened,
        changing = state.type !== this.data.type;
      if (opening) {
        state.draft = this.data.value;
        state.pending = [];
        state.closeRequested = false;
      }
      if (opening || changing) {
        this.setData({
          digits:
            this.data.type === "random" && this.data.visible
              ? shuffleDigits()
              : DIGITS.slice(),
          extraKey:
            this.data.type === "digit"
              ? "."
              : this.data.type === "idcard"
                ? "X"
                : "",
          plateMode: state.draft ? "alnum" : "province",
        });
      }
      state.opened = this.data.visible;
      state.type = this.data.type;
    },
    _vibrate() {
      if (this.data.haptics) wx.vibrateShort({ type: "light", fail: () => {} });
    },
    _commit(value: string) {
      const state = states.get(this);
      if (!state) return;
      state.draft = value;
      state.pending.push(value);
      if (state.pending.length > 100) state.pending.shift();
    },
    onKeyTap(e: WechatMiniprogram.BaseEvent) {
      const state = states.get(this);
      if (!state || !this.data.visible || state.closeRequested) return;
      const char = String(e.currentTarget.dataset.key ?? ""),
        type = this.data.type;
      const current = state.draft,
        value = keyboardInput(
          current,
          char,
          type,
          this.data.plateMode,
          this.data.maxlength,
        );
      if (value === null) return;
      this._vibrate();
      this._commit(value);
      if (type === "plate" && this.data.plateMode === "province")
        this.setData({ plateMode: "alnum" });
      this.$emit("input", { key: char, value });
      if (states.get(this) === state) this.$emit("change", { value });
    },
    onDeleteTap() {
      const state = states.get(this);
      if (!state || !this.data.visible || state.closeRequested || !state.draft)
        return;
      this._vibrate();
      const value = Array.from(state.draft).slice(0, -1).join("");
      this._commit(value);
      if (this.data.type === "plate" && !value)
        this.setData({ plateMode: "province" });
      this.$emit("delete", { value });
      if (states.get(this) === state) this.$emit("change", { value });
    },
    onTogglePlateMode() {
      const state = states.get(this);
      if (
        !state ||
        !this.data.visible ||
        state.closeRequested ||
        this.data.type !== "plate"
      )
        return;
      this._vibrate();
      this.setData({
        plateMode: this.data.plateMode === "province" ? "alnum" : "province",
      });
    },
    _requestClose(confirm = false) {
      const state = states.get(this);
      if (!state || !this.data.visible || state.closeRequested) return;
      state.closeRequested = true;
      if (confirm) {
        this._vibrate();
        this.$emit("confirm", { value: state.draft });
      }
      if (states.get(this) !== state) return;
      this.$emit("visible-change", { visible: false });
      if (states.get(this) === state) this.$emit("close");
    },
    onConfirmTap() {
      this._requestClose(true);
    },
    onHeaderTap() {
      if (this.data.layout === "standard" || this.data.type === "plate")
        this.onConfirmTap();
      else this.onCloseTap();
    },
    onCloseTap() {
      this._requestClose();
    },
    onPopupVisibleChange(
      e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
    ) {
      if (!e.detail.visible) this._requestClose();
    },
  },
});
