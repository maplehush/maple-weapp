import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type StepperVariant = "outlined" | "filled" | "joined";

export type StepperSize = "small" | "medium";

SuperComponent({
  externalClasses: ["m-class-active", "m-class-content"],
  behaviors: [controlledBehavior],

  properties: {
    shape: { type: String, value: "square" },
    variant: { type: String, value: "filled" as StepperVariant },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: Number,
      value: 1,
    },
    min: {
      type: Number,
      value: 0,
    },
    max: {
      type: Number,
      value: 99,
    },
    step: {
      type: Number,
      value: 1,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    disableInput: {
      type: Boolean,
      value: false,
    },
    size: {
      type: String,
      value: "medium" as StepperSize,
    },
  },

  data: { displayValue: 1 },
  observers: {
    "_innerValue, min, max"() {
      this.setData({
        displayValue: this._clamp(
          Number(this.data._innerValue ?? this.data.defaultValue),
        ),
      });
    },
  },
  methods: {
    _step(): number {
      return Number.isFinite(this.data.step) && this.data.step > 0
        ? this.data.step
        : 1;
    },
    _clamp(num: number): number {
      const min = Number.isFinite(this.data.min) ? this.data.min : 0;
      const max = Number.isFinite(this.data.max)
        ? Math.max(min, this.data.max)
        : 99;
      return Math.min(max, Math.max(min, Number.isFinite(num) ? num : min));
    },

    onMinus() {
      const cur = this._clamp(Number(this.data._innerValue ?? this.data.min));
      if (this.data.disabled || cur <= this.data.min) return;
      const next = this._clamp(Number((cur - this._step()).toPrecision(15)));
      this._triggerChange(next);
    },

    onPlus() {
      const cur = this._clamp(Number(this.data._innerValue ?? this.data.min));
      if (this.data.disabled || cur >= this.data.max) return;
      const next = this._clamp(Number((cur + this._step()).toPrecision(15)));
      this._triggerChange(next);
    },

    onBlur(e: WechatMiniprogram.InputBlur) {
      if (this.data.disabled || this.data.disableInput) return;
      const parsed = Number(e.detail.value);
      const next = Number.isNaN(parsed) ? this.data.min : this._clamp(parsed);
      this._triggerChange(next);
      this.setData({
        displayValue: this._clamp(Number(this.data._innerValue)),
      });
    },
  },
});
