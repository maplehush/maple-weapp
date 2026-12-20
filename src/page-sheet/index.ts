import { SuperComponent } from "../common/super-component";
import { buildThemeVarsStyle } from "../common/utils/validator";

const closeRequested = new WeakSet<object>();

SuperComponent({
  externalClasses: [
    "m-class-overlay",
    "m-class-header",
    "m-class-body",
    "m-class-footer",
  ],
  properties: {
    overlayStyle: { type: String, value: "" },
    overlayBlur: { type: Boolean, value: false },
    visible: {
      type: Boolean,
      value: false,
    },
    title: {
      type: String,
      value: "",
    },
    subtitle: {
      type: String,
      value: "",
    },
    /** 抽屉高度，支持 vh / rpx / px，默认近全屏 88vh */
    height: {
      type: String,
      value: "88vh",
    },
    round: {
      type: Boolean,
      value: true,
    },
    overlay: {
      type: Boolean,
      value: true,
    },
    closeOnSlideDown: {
      type: Boolean,
      value: true,
    },
    showHandle: {
      type: Boolean,
      value: true,
    },
    showClose: {
      type: Boolean,
      value: true,
    },
    zIndex: {
      type: Number,
      value: 1000,
    },
    theme: {
      type: String,
      value: "light",
    },
    themeVars: {
      type: Object,
      optionalTypes: [String],
      value: {},
    },
  },

  data: { varsStyle: "" },

  observers: {
    themeVars(vars: string | Record<string, string | number>) {
      this.setData({
        varsStyle: typeof vars === "string" ? vars : buildThemeVarsStyle(vars),
      });
    },
    visible(visible: boolean) {
      if (visible) closeRequested.delete(this);
    },
  },

  methods: {
    onClose() {
      if (!this.data.visible || closeRequested.has(this)) return;
      closeRequested.add(this);
      this.$emit("close");
    },
    onAfterLeave() {
      // Some native dismissal paths only report afterleave.
      this.onClose();
      this.$emit("after-leave");
    },
  },
});
