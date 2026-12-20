import { SuperComponent } from "../common/super-component";
import { popoverPosition } from "../common/utils/popover";
export interface MPopoverAction {
  text: string;
  icon?: string;
  disabled?: boolean;
  value?: string | number;
}
export type { MPopoverPlacement } from "../common/utils/popover";
const states = new WeakMap<object, { version: number }>();
SuperComponent({
  externalClasses: ["m-class-content"],
  properties: {
    visible: { type: Boolean, value: false },
    placement: { type: String, value: "top" },
    theme: { type: String, value: "dark" },
    content: { type: String, value: "" },
    actions: { type: Array, value: [] },
    showArrow: { type: Boolean, value: true },
    closeOnOutside: { type: Boolean, value: true },
  },
  data: { positioned: false, positionStyle: "", resolvedPlacement: "top" },
  observers: {
    "visible, placement, theme, content, actions"() {
      this.reposition();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, { version: 0 });
      this.reposition();
    },
    detached() {
      states.delete(this);
    },
  },
  pageLifetimes: {
    resize() {
      this.reposition();
    },
  },
  methods: {
    reposition() {
      const state = states.get(this);
      if (!state) return;
      const version = ++state.version;
      this.setData({ positioned: false });
      if (!this.data.visible) return;
      wx.nextTick(() => {
        if (
          states.get(this) !== state ||
          state.version !== version ||
          !this.data.visible
        )
          return;
        void Promise.all([
          this.$rect(".m-popover__trigger"),
          this.$rect(".m-popover__bubble"),
        ])
          .then(([anchor, bubble]) => {
            if (
              states.get(this) !== state ||
              state.version !== version ||
              !this.data.visible ||
              !anchor ||
              !bubble
            )
              return;
            const position = popoverPosition(
              this.data.placement,
              anchor,
              bubble,
              (18 * wx.getWindowInfo().windowWidth) / 750,
            );
            this.setData({
              positioned: true,
              resolvedPlacement: position.placement,
              positionStyle: `left: ${position.left}px; top: ${position.top}px; right: auto; bottom: auto; transform: none;`,
            });
          })
          .catch(() => {});
      });
    },
    onTriggerTap() {
      this.$emit("visible-change", { visible: !this.data.visible });
    },
    onOutsideTap() {
      if (this.data.visible && this.data.closeOnOutside)
        this.$emit("visible-change", { visible: false });
    },
    onActionTap(e: WechatMiniprogram.BaseEvent) {
      if (!this.data.visible) return;
      const index = Number(e.currentTarget.dataset.index),
        action = ((this.data.actions || []) as MPopoverAction[])[index];
      if (!action || action.disabled) return;
      this.$emit("select", { action, index });
      this.$emit("visible-change", { visible: false });
    },
    noop() {},
  },
});
