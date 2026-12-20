import { SuperComponent } from "../common/super-component";

export type ButtonColor =
  "default" | "primary" | "danger" | "success" | "warning";
export type ButtonVariant = "solid" | "outlined" | "dashed" | "filled" | "text";
export type ButtonSize = "small" | "medium" | "large";
export type ButtonShape = "rectangle" | "round" | "circle";

SuperComponent({
  behaviors: ["wx://form-field-button"],
  externalClasses: ["m-class-icon", "m-class-content"],

  properties: {
    color: { type: String, value: "default" as ButtonColor },
    variant: {
      type: String,
      value: "solid" as ButtonVariant,
    },
    size: {
      type: String,
      value: "medium" as ButtonSize,
    },
    shape: {
      type: String,
      value: "rectangle" as ButtonShape,
    },
    block: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    loading: {
      type: Boolean,
      value: false,
    },
    icon: {
      type: String,
      value: "",
    },
    formType: { type: String, value: "" },
    lang: { type: String, value: "zh_CN" },
    sessionFrom: { type: String, value: "" },
    sendMessageTitle: { type: String, value: "" },
    sendMessagePath: { type: String, value: "" },
    sendMessageImg: { type: String, value: "" },
    showMessageCard: { type: Boolean, value: false },
    appParameter: { type: String, value: "" },
    phoneNumberNoQuotaToast: { type: Boolean, value: true },
    openType: {
      type: String,
      value: "",
    },
  },

  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent("click", e.detail);
    },
    onChooseAvatar(e: WechatMiniprogram.CustomEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent("chooseavatar", e.detail);
    },
    onNativeEvent(e: WechatMiniprogram.CustomEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent(e.type, e.detail);
    },
  },
});
