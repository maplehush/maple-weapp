import { addUnit } from "../common/utils/validator";
import { SuperComponent } from "../common/super-component";

const EMPTY_PRESETS: Record<
  string,
  { icon: string; title: string; description: string }
> = {
  default: {
    icon: "inbox",
    title: "暂无数据",
    description: "当前列表还没有任何内容",
  },
  search: {
    icon: "search",
    title: "未找到相关结果",
    description: "换个关键词再试试吧",
  },
  network: {
    icon: "wifi-off",
    title: "网络连接异常",
    description: "请检查网络设置后重新加载",
  },
  error: {
    icon: "circle-alert",
    title: "加载失败",
    description: "服务开了一点小差，请稍后重试",
  },
};

SuperComponent({
  externalClasses: [
    "m-class-icon",
    "m-class-content",
    "m-class-title",
    "m-class-desc",
  ],
  properties: {
    useImageSlot: { type: Boolean, value: false },
    image: { type: String, value: "" },
    imageSize: { type: null, value: "180rpx" },
    preset: { type: String, value: "default" },
    compact: { type: Boolean, value: false },
    icon: { type: null, value: null },
    title: { type: null, value: null },
    description: { type: null, value: null },
    actionText: { type: String, value: "" },
  },
  data: {
    computedImageSize: "180rpx",
    resolvedIcon: "inbox",
    resolvedTitle: "暂无数据",
    resolvedDescription: "当前列表还没有任何内容",
  },
  observers: {
    imageSize(value: string | number) {
      this.setData({ computedImageSize: addUnit(value) || "180rpx" });
    },
    "preset, icon, title, description"() {
      const preset = EMPTY_PRESETS[this.data.preset] || EMPTY_PRESETS.default;
      this.setData({
        resolvedIcon: this.data.icon ?? preset.icon,
        resolvedTitle: this.data.title ?? preset.title,
        resolvedDescription: this.data.description ?? preset.description,
      });
    },
  },
  methods: {
    onAction() {
      this.$emit("action", {});
    },
  },
});
