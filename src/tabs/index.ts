import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type TabsVariant = "line" | "pill";
export type TabsPillStyle = "solid" | "soft";

export interface TabOption {
  value: string;
  label: string;
  disabled?: boolean;
}

function getScrollTarget(index: number): string {
  if (index < 0) return "";
  return index === 0 ? "m-tabs-start" : `m-tab-${index}`;
}

SuperComponent({
  externalClasses: ['m-class-active'],
  behaviors: [controlledBehavior],

  properties: {
    variant: { type: String, value: "pill" as TabsVariant },
    pillStyle: { type: String, value: "solid" as TabsPillStyle },
    options: {
      type: Array,
      value: [] as TabOption[],
    },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: "",
    },
  },

  data: {
    scrollIntoView: "",
  },

  observers: {
    "_innerValue, options"(value: unknown, options: TabOption[]) {
      const index = Array.isArray(options)
        ? options.findIndex((item) => item.value === value)
        : -1;
      this.setData({ scrollIntoView: getScrollTarget(index) });
    },
  },
  methods: {
    onSelect(e: WechatMiniprogram.BaseEvent) {
      const { value, disabled, index } = e.currentTarget.dataset as {
        value: string;
        disabled?: boolean;
        index: number;
      };
      if (disabled || value === this.data._innerValue) return;
      this.setData({ scrollIntoView: getScrollTarget(index) });
      this._triggerChange(value, { index });
    },
  },
});
