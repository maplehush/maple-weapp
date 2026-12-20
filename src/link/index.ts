import { SuperComponent } from "../common/super-component";

SuperComponent({
  externalClasses: ["m-class-icon", "m-class-content"],

  properties: {
    /** 语义主题：primary | default | success | warning | danger */
    theme: { type: String, value: "primary" },
    /** 尺寸：small | medium | large */
    size: { type: String, value: "medium" },
    /** 链接文案（也可使用默认插槽） */
    content: { type: String, value: "" },
    /** 是否显示下划线 */
    underline: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    prefixIcon: { type: String, value: "" },
    suffixIcon: { type: String, value: "" },
    /** 小程序页面路径 */
    url: { type: String, value: "" },
    /** 跳转方式：navigate | redirect | switchTab | reLaunch | navigateBack */
    openType: { type: String, value: "navigate" },
  },

  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.disabled) return;
      this.$emit("click", { event: e, url: this.data.url });

      const url = this.data.url as string;
      const openType = this.data.openType as string;
      if (openType === "navigateBack") {
        wx.navigateBack({ fail: () => {} });
        return;
      }
      if (!url) return;

      if (openType === "redirect") {
        wx.redirectTo({ url, fail: () => {} });
      } else if (openType === "switchTab") {
        wx.switchTab({ url, fail: () => {} });
      } else if (openType === "reLaunch") {
        wx.reLaunch({ url, fail: () => {} });
      } else {
        wx.navigateTo({ url, fail: () => {} });
      }
    },
  },
});
