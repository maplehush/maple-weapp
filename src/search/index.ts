import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type SearchVariant = "filled" | "outlined";

export type SearchShape = "square" | "round";

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-icon'],
  behaviors: [controlledBehavior],

  properties: {
    variant: { type: String, value: "filled" as SearchVariant },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: "",
    },
    placeholder: {
      type: String,
      value: "搜索关键词",
    },
    shape: {
      type: String,
      value: "round" as SearchShape,
    },
    action: {
      type: String,
      value: "",
    },
    focus: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    clearable: {
      type: Boolean,
      value: true,
    },
  },

  data: { focused: false },
  methods: {
    onFocus(e: WechatMiniprogram.InputFocus) {
      if (this.data.disabled) return;
      this.setData({ focused: true });
      this.triggerEvent("focus", e.detail);
    },
    onBlur(e: WechatMiniprogram.InputBlur) {
      this.setData({ focused: false });
      this.triggerEvent("blur", e.detail);
    },
    onInput(e: WechatMiniprogram.Input) {
      if (this.data.disabled) return;
      this._triggerChange(e.detail.value);
    },

    onConfirm(e: WechatMiniprogram.InputConfirm) {
      if (this.data.disabled) return;
      this.triggerEvent("search", { value: e.detail.value });
    },

    onClear() {
      if (this.data.disabled) return;
      this._triggerChange("");
      this.triggerEvent("clear");
    },

    onActionTap() {
      if (this.data.disabled) return;
      this.triggerEvent("action-click", { value: this.data._innerValue });
      if (this.data.action === "取消")
        this.triggerEvent("cancel", { value: this.data._innerValue });
    },
  },
});
