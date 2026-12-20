import { SuperComponent } from "../common/super-component";
import {
  getPortalTheme,
  subscribePortalTheme,
} from "../common/utils/theme-context";
import type { MShareSheetOption } from "./types";
export type { MShareSheetOption } from "./types";

const states = new WeakMap<
  object,
  { closing: boolean; unsubscribe?: () => void }
>();
SuperComponent({
  externalClasses: ["m-class", "m-class-header", "m-class-cancel"],
  properties: {
    visible: { type: Boolean, value: false },
    title: { type: String, value: "" },
    description: { type: String, value: "" },
    options: { type: Array, value: [] },
    cancelText: { type: String, value: "取消" },
    overlay: { type: Boolean, value: true },
    closeOnOverlayClick: { type: Boolean, value: true },
  },
  data: {
    rows: [] as MShareSheetOption[][],
    renderRows: [] as {
      key: number;
      items: (MShareSheetOption & { key: number })[];
    }[],
    portalTheme: "light",
    portalVarsStyle: "",
  },
  observers: {
    options(value: MShareSheetOption[] | MShareSheetOption[][]) {
      this._normalizeOptions(value);
    },
    visible(value: boolean) {
      const state = states.get(this);
      if (state && value) state.closing = false;
    },
  },
  lifetimes: {
    attached() {
      const state = {
        closing: false,
        unsubscribe: undefined as (() => void) | undefined,
      };
      states.set(this, state);
      const snap = getPortalTheme();
      this.setData({
        portalTheme: snap.theme,
        portalVarsStyle: snap.varsStyle,
      });
      state.unsubscribe = subscribePortalTheme((next) => {
        if (states.get(this) === state)
          this.setData({
            portalTheme: next.theme,
            portalVarsStyle: next.varsStyle,
          });
      });
      this._normalizeOptions(
        this.data.options as MShareSheetOption[] | MShareSheetOption[][],
      );
    },
    detached() {
      states.get(this)?.unsubscribe?.();
      states.delete(this);
    },
  },
  methods: {
    _normalizeOptions(value: MShareSheetOption[] | MShareSheetOption[][]) {
      const input = Array.isArray(value) ? value : [],
        multi = Array.isArray(input[0]);
      const rows = (multi ? input : [input])
        .filter(Array.isArray)
        .map((row) =>
          (row as MShareSheetOption[]).filter(
            (option) =>
              option &&
              !Array.isArray(option) &&
              typeof option.name === "string" &&
              typeof option.icon === "string",
          ),
        );
      const normalized = rows.filter((row) => row.length);
      this.setData({
        rows: normalized,
        renderRows: normalized.map((row, key) => ({
          key,
          items: row.map((option, key) => ({ ...option, key })),
        })),
      });
    },
    _canClose() {
      const state = states.get(this);
      return state && this.data.visible && !state.closing;
    },
    _close(trigger: string) {
      const state = states.get(this);
      if (!state) return;
      state.closing = true;
      this.$emit("close", { trigger });
      this.$emit("visible-change", { visible: false });
    },
    onSelect(e: WechatMiniprogram.BaseEvent) {
      if (!this._canClose()) return;
      const rowIndex = Number(e.currentTarget.dataset.row),
        index = Number(e.currentTarget.dataset.index),
        option = this.data.rows[rowIndex]?.[index];
      if (!option || option.disabled) return;
      states.get(this)!.closing = true;
      this.$emit("select", { option, rowIndex, index });
      this._close("select");
    },
    onCancel() {
      if (!this._canClose()) return;
      states.get(this)!.closing = true;
      this.$emit("cancel");
      this._close("cancel");
    },
    onPopupVisibleChange(
      e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
    ) {
      if (!e.detail.visible && this._canClose()) this._close("overlay");
    },
  },
});
