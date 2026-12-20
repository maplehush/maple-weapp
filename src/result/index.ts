import { SuperComponent } from "../common/super-component";

export type MResultStatus =
  "success" | "error" | "warning" | "info" | "waiting";

export type MResultTheme =
  "default" | "success" | "warning" | "error" | "waiting";

const THEME_ICON_MAP: Record<MResultTheme, string> = {
  default: "info",
  success: "circle-check",
  warning: "circle-alert",
  error: "circle-x",
  waiting: "clock",
};

SuperComponent({
  externalClasses: ["m-class", "m-class-title", "m-class-desc"],

  properties: {
    useImageSlot: { type: Boolean, value: false },
    useIconSlot: { type: Boolean, value: false },
    /** 结果主题：default | success | warning | error | waiting */
    theme: { type: String, value: "default" },
    /** 兼容旧属性 status（若传入非空则优先使用） */
    status: { type: String, value: "" },
    /** 自定义图标名 */
    icon: { type: String, value: "" },
    /** 自定义插画图片地址（优先级高于 icon） */
    image: { type: String, value: "" },
    title: { type: String, value: "" },
    description: { type: String, value: "" },
    primaryButtonText: { type: String, value: "" },
    secondaryButtonText: { type: String, value: "" },
  },

  data: {
    resolvedTheme: "default" as MResultTheme,
    resolvedIcon: "info",
  },

  observers: {
    "theme, status, icon"() {
      this._syncVisual();
    },
  },

  lifetimes: {
    attached() {
      this._syncVisual();
    },
  },

  methods: {
    _syncVisual() {
      const raw = (this.data.status || this.data.theme || "default") as string;
      const normalized = (raw === "info" ? "default" : raw) as MResultTheme;
      const resolvedTheme: MResultTheme = Object.prototype.hasOwnProperty.call(
        THEME_ICON_MAP,
        normalized,
      )
        ? normalized
        : "default";
      this.setData({
        resolvedTheme,
        resolvedIcon: this.data.icon || THEME_ICON_MAP[resolvedTheme],
      });
    },

    onPrimaryTap() {
      this.$emit("primary-click");
    },

    onSecondaryTap() {
      this.$emit("secondary-click");
    },
  },
});
