import { circleProgress, clampPercent } from "../common/utils/progress";
import { SuperComponent } from "../common/super-component";
import { addUnit } from "../common/utils/validator";

export type ProgressTheme = "line" | "circle";
export type ProgressStatus =
  "default" | "normal" | "success" | "warning" | "error" | "danger";

SuperComponent({
  externalClasses: ["m-class-content"],
  lifetimes: {
    attached() {
      const state = circleProgress(
        this.data.percent ?? this.data.percentage,
        0,
      );
      this.setData({
        ...state,
        rightTransition: "none",
        leftTransition: "none",
      });
    },
  },
  properties: {
    percent: { type: Number, optionalTypes: [null], value: null },
    type: { type: String, value: "" },
    percentage: {
      type: Number,
      value: 0,
    },
    theme: {
      type: String,
      value: "line" as ProgressTheme,
    },
    status: {
      type: String,
      value: "default" as ProgressStatus,
    },
    showInfo: {
      type: Boolean,
      value: true,
    },
    strokeWidth: {
      type: null,
      value: "12rpx",
    },
    /** 环形进度条直径 */
    size: {
      type: null,
      value: "160rpx",
    },
    color: {
      type: String,
      value: "",
    },
    trackColor: {
      type: String,
      value: "",
    },
  },

  data: {
    clamped: 0,
    rightDeg: -180,
    leftDeg: -180,
    rightTransition: "none",
    leftTransition: "none",
    computedStroke: "12rpx",
    computedSize: "160rpx",
  },

  methods: {
    updateCircle(next: number) {
      const state = circleProgress(next, this.data.clamped);
      if (state.clamped !== this.data.clamped) this.setData(state);
    },
  },
  observers: {
    "percentage, percent"() {
      this.updateCircle(
        clampPercent(this.data.percent ?? this.data.percentage),
      );
    },
    strokeWidth(val: string | number) {
      this.setData({ computedStroke: addUnit(val) || "12rpx" });
    },
    size(val: string | number) {
      this.setData({ computedSize: addUnit(val) || "160rpx" });
    },
  },
});
