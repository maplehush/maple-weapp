import { SuperComponent } from "../common/super-component";
SuperComponent({
  properties: {
    status: { type: String, value: "idle" },
    loadingText: { type: String, value: "正在加载更多..." },
    nomoreText: { type: String, value: "已经到底啦" },
    noMoreText: { type: String, optionalTypes: [null], value: null },
    idleText: { type: String, value: "上拉或点击加载更多" },
    errorText: { type: String, optionalTypes: [null], value: null },
    errorPrefix: { type: String, value: "加载失败，" },
    errorActionText: { type: String, value: "点击重试" },
  },
  methods: {
    onTap() {
      if (this.data.status === "error") this.$emit("retry", {});
      else if (this.data.status === "idle") this.$emit("load", {});
    },
  },
});
