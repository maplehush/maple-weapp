import { SuperComponent } from "../common/super-component";
import { addUnit } from "../common/utils/validator";

SuperComponent({
  properties: {
    preview: { type: Boolean, value: false },
    previewUrls: { type: Array, value: [] as string[] },
    width: { type: null, value: "" },
    height: { type: null, value: "" },
    showLoading: { type: Boolean, value: true },
    showError: { type: Boolean, value: true },
    src: {
      type: String,
      value: "",
    },
    mode: {
      type: String,
      value: "aspectFill",
    },
    showMenuByLongpress: { type: Boolean, value: false },
    webp: { type: Boolean, value: false },
    fadeShow: { type: Boolean, value: true },
    lazyLoad: {
      type: Boolean,
      value: false,
    },
    radius: {
      type: null,
      value: "",
    },
    /** 占位模式：mesh（三色弥散流光）| none */
    placeholder: {
      type: String,
      value: "mesh",
    },
  },

  data: {
    loaded: false,
    failed: false,
    computedRadius: "",
    computedWidth: "",
    computedHeight: "",
  },

  observers: {
    width(value: string | number) {
      this.setData({ computedWidth: addUnit(value) });
    },
    height(value: string | number) {
      this.setData({ computedHeight: addUnit(value) });
    },
    src() {
      this.setData({ loaded: false, failed: false });
    },
    radius(val: string | number) {
      this.setData({ computedRadius: addUnit(val) });
    },
  },

  methods: {
    onTap() {
      this.$emit("click", { src: this.data.src });
      if (
        !this.data.preview ||
        !this.data.src ||
        !this.data.loaded ||
        this.data.failed
      )
        return;
      const configured = this.data.previewUrls.filter(
        (url): url is string => typeof url === "string" && url.length > 0,
      );
      const urls = configured.includes(this.data.src)
        ? configured
        : [this.data.src, ...configured];
      wx.previewImage({ current: this.data.src, urls, fail: () => {} });
    },
    onLoad(e: WechatMiniprogram.ImageLoad) {
      this.setData({ loaded: true, failed: false });
      this.triggerEvent("load", e.detail);
    },
    onError(e: WechatMiniprogram.ImageError) {
      this.setData({ loaded: true, failed: true });
      this.triggerEvent("error", e.detail);
    },
  },
});
