import { SuperComponent } from "../common/super-component";
import { sliderVisual } from "../common/utils/slider";
const live = new WeakMap<object, { version: number }>();
SuperComponent({
  properties: {
    value: { type: null, value: 0 },
    min: { type: Number, value: 0 },
    max: { type: Number, value: 100 },
    step: { type: Number, value: 1 },
    range: { type: Boolean, value: false },
    showTooltip: { type: Boolean, value: true },
    showValue: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    activeColor: { type: String, value: "" },
  },
  data: {
    ...sliderVisual(0, 0, 100, 1, false),
    trackLeft: 0,
    trackWidth: 0,
    draggingThumb: "",
    wxsConfig: {},
  },
  observers: {
    "value, min, max, step, range, disabled"() {
      this._syncValue();
    },
  },
  lifetimes: {
    attached() {
      live.set(this, { version: 0 });
      this._syncValue();
    },
    ready() {
      this._measureTrack();
    },
    detached() {
      live.delete(this);
    },
  },
  pageLifetimes: {
    resize() {
      this._measureTrack();
    },
    show() {
      this._measureTrack();
    },
  },
  methods: {
    _publishConfig() {
      this.setData({
        wxsConfig: {
          min: this.data.safeMin,
          max: this.data.safeMax,
          step: this.data.safeStep,
          range: this.data.range,
          disabled: this.data.disabled,
          v1: this.data.v1,
          v2: this.data.v2,
          trackLeft: this.data.trackLeft,
          trackWidth: this.data.trackWidth,
        },
      });
    },
    _measureTrack() {
      const state = live.get(this);
      if (!state) return;
      const version = ++state.version;
      void this.$rect(".m-slider__track")
        .then((rect) => {
          if (
            live.get(this) !== state ||
            state.version !== version ||
            !rect ||
            rect.width <= 0
          )
            return;
          this.setData({ trackLeft: rect.left, trackWidth: rect.width });
          this._publishConfig();
        })
        .catch(() => {});
    },
    _syncValue() {
      const visual = sliderVisual(
        this.data.value,
        this.data.min,
        this.data.max,
        this.data.step,
        this.data.range,
      );
      const previous = this.data.wxsConfig as {
        min?: number;
        max?: number;
        step?: number;
        range?: boolean;
      };
      if (
        this.data.draggingThumb &&
        !this.data.disabled &&
        previous.min === visual.safeMin &&
        previous.max === visual.safeMax &&
        previous.step === visual.safeStep &&
        previous.range === this.data.range
      )
        return;
      this.setData({
        ...visual,
        ...(this.data.disabled ? { draggingThumb: "" } : {}),
      });
      this._publishConfig();
    },
    onDragStart(e: { activeThumb: string }) {
      if (this.data.disabled) return;
      this._measureTrack();
      this.setData({ draggingThumb: e.activeThumb });
    },
    onDragging(e: { value: number | number[]; v1: number; v2: number }) {
      if (this.data.disabled) return;
      this.setData({ v1: e.v1, v2: e.v2 });
      this.$emit("drag", { value: e.value });
    },
    onDragEnd(e: { value: number | number[] }) {
      if (this.data.disabled) return;
      this.setData({
        ...sliderVisual(
          e.value,
          this.data.min,
          this.data.max,
          this.data.step,
          this.data.range,
        ),
        draggingThumb: "",
      });
      this._publishConfig();
      this.$emit("change", {
        value: this.data.range ? [this.data.v1, this.data.v2] : this.data.v1,
      });
    },
    onDragCancel() {
      this.setData({ draggingThumb: "" });
      this._syncValue();
    },
  },
});
