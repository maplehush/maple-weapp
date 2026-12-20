import { SuperComponent } from "../common/super-component";
import { buildThemeVarsStyle } from "../common/utils/validator";

export interface ActionSheetItem {
  label: string;
  subname?: string;
  value?: string;
  danger?: boolean;
  disabled?: boolean;
}

SuperComponent({
  externalClasses: [
    "m-class-overlay",
    "m-class-header",
    "m-class-body",
    "m-class-footer",
  ],
  properties: {
    overlayBlur: { type: Boolean, value: false },
    visible: {
      type: Boolean,
      value: false,
    },
    description: {
      type: String,
      value: "",
    },
    items: {
      type: Array,
      value: [] as ActionSheetItem[],
    },
    cancelText: {
      type: String,
      value: "取消",
    },
    showCancel: {
      type: Boolean,
      value: true,
    },
    closeOnOverlayClick: {
      type: Boolean,
      value: true,
    },
    theme: {
      type: String,
      value: "light",
    },
    themeVars: { type: Object, optionalTypes: [String], value: {} },
  },

  data: { varsStyle: "" },
  observers: {
    themeVars(vars: string | Record<string, string | number>) {
      this.setData({
        varsStyle: typeof vars === "string" ? vars : buildThemeVarsStyle(vars),
      });
    },
  },

  methods: {
    onSelect(e: WechatMiniprogram.BaseEvent) {
      if (!this.data.visible) return;
      const index = Number(e.currentTarget.dataset.index);
      if (!Number.isInteger(index) || index < 0) return;
      const item = (this.data.items as ActionSheetItem[])[index];
      if (!item || item.disabled) return;
      this.triggerEvent("select", {
        item,
        index,
        value: item.value ?? item.label,
      });
      this.triggerEvent("close");
    },

    onCancel() {
      if (!this.data.visible || !this.data.showCancel) return;
      this.triggerEvent("cancel");
      this.triggerEvent("close");
    },

    onClose() {
      if (!this.data.visible || !this.data.closeOnOverlayClick) return;
      this.triggerEvent("close");
    },
  },
});
