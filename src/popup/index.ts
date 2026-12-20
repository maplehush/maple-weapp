import { transitionBehavior } from "../common/behaviors/transition";
import { SuperComponent } from "../common/super-component";
import { selectorThemeBehavior } from "../common/behaviors/selector-theme";

export type PopupPlacement = "bottom" | "center" | "top" | "left" | "right";

const closeRequests = new WeakSet<object>();

SuperComponent({
  behaviors: [selectorThemeBehavior, transitionBehavior],
  externalClasses: ["m-class-content", "m-class-overlay"],
  properties: {
    lockScroll: { type: Boolean, value: true },
    safeAreaInsetTop: { type: Boolean, value: true },
    title: { type: String, value: "" },
    cancelText: { type: String, value: "" },
    confirmText: { type: String, value: "" },
    useCloseSlot: { type: Boolean, value: false },
    closeable: { type: Boolean, value: false },
    // Empty means inherit the original closeBtnPosition API. Effective default: top-right.
    closePosition: { type: String, value: "" },
    showClose: { type: Boolean, value: false },
    closeBtnPosition: { type: String, value: "top-right" },
    transparent: { type: Boolean, value: false },
    overlayBlur: { type: Boolean, value: false },
    overlay: { type: Boolean, value: true },
    round: { type: Boolean, value: true },
    safeAreaInsetBottom: { type: Boolean, value: true },
    showHandle: { type: Boolean, value: false },
    visible: {
      type: Boolean,
      value: false,
    },
    placement: {
      type: String,
      value: "bottom" as PopupPlacement,
    },
    closeOnOverlayClick: {
      type: Boolean,
      value: true,
    },
    zIndex: {
      type: Number,
      value: 1000,
    },
  },

  data: {
    realVisible: false,
    transitionName: "slide-up",
    resolvedShowClose: false,
    resolvedClosePosition: "top-right",
  },
  lifetimes: {
    attached() {
      this._syncCloseOptions();
    },
  },
  observers: {
    "closeable, showClose, closePosition, closeBtnPosition"() {
      this._syncCloseOptions();
    },
    visible(visible: boolean) {
      if (visible) {
        closeRequests.delete(this);
      }
    },
    placement(placement: string) {
      const names: Record<string, string> = {
        bottom: "slide-up",
        top: "slide-down",
        left: "slide-left",
        right: "slide-right",
        center: "dialog-bounce",
      };
      this.setData({ transitionName: names[placement] || "slide-up" });
    },
  },
  methods: {
    _syncCloseOptions() {
      const position = this.data.closePosition || this.data.closeBtnPosition;
      this.setData({
        resolvedShowClose: this.data.closeable || this.data.showClose,
        resolvedClosePosition:
          position === "bottom-center" ? "bottom-center" : "top-right",
      });
    },
    onCloseTap() {
      this.onCloseBtnTap();
    },
    onCloseBtnTap() {
      if (
        !this.data.visible ||
        this.data.transitionStatus === "leaving" ||
        closeRequests.has(this)
      )
        return;
      closeRequests.add(this);
      this.$emit("visible-change", { visible: false, trigger: "close-btn" });
      this.$emit("close", { trigger: "close-btn" });
    },
    onCancelTap() {
      if (!this.data.visible || closeRequests.has(this)) return;
      closeRequests.add(this);
      this.$emit("cancel");
      this.$emit("visible-change", { visible: false, trigger: "cancel" });
    },
    onConfirmTap() {
      if (this.data.visible && !closeRequests.has(this)) this.$emit("confirm");
    },
    onOverlayTap() {
      if (
        !this.data.visible ||
        !this.data.closeOnOverlayClick ||
        closeRequests.has(this)
      )
        return;
      closeRequests.add(this);
      this.triggerEvent("visible-change", {
        visible: false,
        trigger: "overlay",
      });
      this.triggerEvent("close", { trigger: "overlay" });
    },
    noop() {
      // 阻止滚动穿透
    },
  },
});
