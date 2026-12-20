import { SuperComponent } from "../common/super-component";
import { getNavMetrics } from "../common/utils/system";
import { finite, clampFloat } from "../common/utils/floating";
export type MFabTheme = "primary" | "default" | "dark";
export interface MFabAction {
  icon: string;
  text?: string;
  value?: string | number;
  disabled?: boolean;
}
interface FabState {
  positioned: boolean;
  measure: number;
  resize: () => void;
}
const states = new WeakMap<object, FabState>();
SuperComponent({
  externalClasses: ["m-class", "m-class-btn"],
  properties: {
    icon: { type: String, value: "plus" },
    text: { type: String, value: "" },
    theme: { type: String, value: "primary" },
    draggable: { type: Boolean, value: true },
    magnetic: { type: Boolean, value: true },
    gap: { type: Number, value: 16 },
    bottom: { type: Number, value: 96 },
    actions: { type: Array, value: [] },
    zIndex: { type: Number, value: 900 },
  },
  data: {
    expanded: false,
    side: "right",
    ready: false,
    initX: 0,
    initY: 0,
    fabW: 52,
    fabH: 52,
    gesture: {
      x: 0,
      y: 0,
      minX: 16,
      maxX: 307,
      minY: 88,
      maxY: 591,
      draggable: true,
      magnetic: true,
      revision: 0,
    },
  },
  observers: {
    "gap, bottom, draggable, magnetic"() {
      if (states.has(this)) this._layout();
    },
    text() {
      if (states.has(this)) this._measure();
    },
    actions(value: MFabAction[]) {
      if (!value?.length && this.data.expanded)
        this.setData({ expanded: false });
    },
  },
  lifetimes: {
    attached() {
      const state: FabState = {
        positioned: false,
        measure: 0,
        resize: () => {
          this._layout(true);
          this._measure();
        },
      };
      states.set(this, state);
      this.setData({ fabW: this.data.text ? 112 : 52 });
      this._layout();
      wx.onWindowResize?.(state.resize);
    },
    ready() {
      this._measure();
    },
    detached() {
      const state = states.get(this);
      if (state) wx.offWindowResize?.(state.resize);
      states.delete(this);
    },
  },
  methods: {
    _measure() {
      const state = states.get(this);
      if (!state) return;
      const revision = ++state.measure;
      wx.nextTick(() => {
        if (states.get(this) !== state) return;
        this.$rect(".m-fab__btn").then((rect) => {
          if (
            states.get(this) !== state ||
            state.measure !== revision ||
            !rect?.width ||
            !rect.height
          )
            return;
          this.setData({ fabW: rect.width, fabH: rect.height });
          this._layout();
        });
      });
    },
    _layout(refresh = false) {
      const state = states.get(this);
      if (!state) return;
      let win: Partial<WechatMiniprogram.WindowInfo> = {};
      try {
        win = wx.getWindowInfo() || {};
      } catch {}
      const nav = getNavMetrics(refresh),
        w = finite(win.windowWidth, 375, 1),
        h = finite(win.windowHeight, 667, 1);
      const gap = Math.min(
        finite(this.data.gap, 16),
        Math.max(0, (w - this.data.fabW) / 2),
      );
      const minX = gap,
        maxX = Math.max(minX, w - this.data.fabW - gap);
      const minY = Math.min(
        nav.totalHeight + 12,
        Math.max(0, h - this.data.fabH),
      );
      const maxY = Math.max(minY, h - this.data.fabH - nav.safeAreaBottom - 16);
      const x = clampFloat(
        !state.positioned ||
          Math.abs(this.data.gesture.x - this.data.gesture.maxX) < 1
          ? maxX
          : this.data.gesture.x,
        minX,
        maxX,
      );
      const y = clampFloat(
        state.positioned
          ? this.data.gesture.y
          : h -
              this.data.fabH -
              finite(this.data.bottom, 96) -
              nav.safeAreaBottom,
        minY,
        maxY,
      );
      state.positioned = true;
      this.setData({
        ready: true,
        initX: x,
        initY: y,
        gesture: {
          x,
          y,
          minX,
          maxX,
          minY,
          maxY,
          draggable: this.data.draggable,
          magnetic: this.data.magnetic,
          revision: this.data.gesture.revision + 1,
        },
      });
    },
    onDragFinish(e: {
      x: number;
      y: number;
      side: "left" | "right";
      revision: number;
    }) {
      if (!states.has(this) || e.revision !== this.data.gesture.revision)
        return;
      const cfg = this.data.gesture,
        x = clampFloat(e.x, cfg.minX, cfg.maxX),
        y = clampFloat(e.y, cfg.minY, cfg.maxY);
      this.setData({
        side: e.side,
        expanded: false,
        initX: x,
        initY: y,
        gesture: { ...cfg, x, y },
      });
      this.$emit("drag-end", { x, y, side: e.side });
    },
    onMainTap() {
      if (!states.has(this)) return;
      const actions = this.data.actions as MFabAction[];
      if (actions.length) {
        const expanded = !this.data.expanded;
        this.setData({ expanded });
        this.$emit("expand-change", { expanded });
      } else this.$emit("click");
    },
    onActionTap(e: WechatMiniprogram.BaseEvent) {
      if (!states.has(this)) return;
      const index = Number(e.currentTarget.dataset.index),
        action = (this.data.actions as MFabAction[])[index];
      if (!action || action.disabled) return;
      this.setData({ expanded: false });
      this.$emit("select", { action, index });
    },
  },
});
