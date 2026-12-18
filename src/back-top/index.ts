import { SuperComponent } from "../common/super-component";

export type BackTopTheme = "round" | "half-round" | "primary";

SuperComponent({
  externalClasses: ['m-class-icon'],
  properties: {
    visible: {
      type: Boolean,
      value: true,
    },
    theme: {
      type: String,
      value: "round" as BackTopTheme,
    },
    text: {
      type: String,
      value: "",
    },
    icon: {
      type: String,
      value: "chevron-up",
    },
    fixed: {
      type: Boolean,
      value: true,
    },
    bottom: {
      type: String,
      value: "140rpx",
    },
    right: {
      type: String,
      value: "32rpx",
    },
    duration: {
      type: Number,
      value: 300,
    },
    zIndex: {
      type: Number,
      value: 90,
    },
  },

  methods: {
    onTap() {
      wx.pageScrollTo({
        scrollTop: 0,
        duration: this.data.duration,
        fail: () => {},
      });
      this.triggerEvent("to-top");
    },
  },
});
