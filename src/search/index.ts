import { optimisticFocusBehavior } from "../common/behaviors/optimistic-focus";
import { cursorColorBehavior } from "../common/behaviors/cursor-color";
import { controlledBehavior } from "../common/behaviors/controlled";
import { SuperComponent } from "../common/super-component";

export type SearchVariant = "filled" | "outlined";

export type SearchShape = "square" | "round";

SuperComponent({
  externalClasses: ["m-class-content", "m-class-icon"],
  behaviors: [controlledBehavior, cursorColorBehavior, optimisticFocusBehavior],

  properties: {
    actionTrigger: { type: String, value: "input" },
    actionText: { type: null, value: null },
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

  data: { focused: false, showAction: false, resolvedActionText: "" },
  observers: {
    "_innerValue, focused, actionTrigger, actionText, action"() {
      const { actionTrigger, focused } = this.data;
      const text = String(this.data.actionText ?? this.data.action);
      const value = Boolean(this.data._innerValue);
      const showAction =
        Boolean(text) &&
        actionTrigger !== "never" &&
        (actionTrigger === "always" ||
          (actionTrigger === "focus" ? focused || value : value));
      this.setData({ showAction, resolvedActionText: text });
    },
  },
  methods: {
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
      if (this.data.resolvedActionText === "取消")
        this.triggerEvent("cancel", { value: this.data._innerValue });
    },
  },
});
