import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type SegmentedSize = "sm" | "md" | "lg";

export interface SegmentedOption {
  value: string;
  label: string;
}

SuperComponent({
  externalClasses: ['m-class-active'],
  behaviors: [controlledBehavior],

  properties: {
    theme: { type: String, value: "default" },
    options: {
      type: Array,
      value: [] as SegmentedOption[],
    },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: "",
    },
    size: {
      type: String,
      value: "md" as SegmentedSize,
    },
    inline: { type: Boolean, value: false },
  },

  data: {
    activeIndex: 0,
  },

  observers: {
    "_innerValue, options"(val: string, options: SegmentedOption[]) {
      const idx = Array.isArray(options)
        ? options.findIndex((o) => o.value === val)
        : -1;
      const nextIdx = idx >= 0 ? idx : 0;
      if (nextIdx !== this.data.activeIndex) {
        this.setData({ activeIndex: nextIdx });
      }
    },
  },

  methods: {
    onSelect(e: WechatMiniprogram.BaseEvent) {
      const { value, index } = e.currentTarget.dataset as {
        value: string;
        index: number;
      };
      if (value === this.data._innerValue) return;
      this._triggerChange(value, { index });
    },
  },
});
