import { SuperComponent } from "../common/super-component";

export type MNavbarBackTopTrigger = "double" | "single" | "none";
const lastTaps = new WeakMap<object, number>();

interface NavMetrics {
  statusBarHeight: number;
  navBarHeight: number;
  totalHeight: number;
  capsuleRightPadding: number;
  capsuleHeight: number;
}

function measureNavMetrics(): NavMetrics {
  let statusBarHeight = 20;
  let windowWidth = 375;

  try {
    const win = wx.getWindowInfo();
    if (Number.isFinite(win?.statusBarHeight) && win.statusBarHeight >= 0)
      statusBarHeight = win.statusBarHeight;
    if (Number.isFinite(win?.windowWidth) && win.windowWidth > 0)
      windowWidth = win.windowWidth;
  } catch {
    // 兜底默认值
  }

  let capsuleHeight = 32;
  let navBarHeight = 44;
  let capsuleRightPadding = 96;

  try {
    const rect = wx.getMenuButtonBoundingClientRect();
    if (
      rect &&
      Number.isFinite(rect.height) &&
      rect.height > 0 &&
      Number.isFinite(rect.top) &&
      rect.top > 0 &&
      Number.isFinite(rect.left) &&
      rect.left >= 0 &&
      rect.left < windowWidth
    ) {
      capsuleHeight = rect.height;
      const gap = Math.max(rect.top - statusBarHeight, 4);
      navBarHeight = rect.height + gap * 2;
      capsuleRightPadding = Math.max(windowWidth - rect.left + 8, 96);
    }
  } catch {
    // 兜底默认值
  }

  return {
    statusBarHeight,
    navBarHeight,
    totalHeight: statusBarHeight + navBarHeight,
    capsuleRightPadding,
    capsuleHeight,
  };
}

SuperComponent({
  externalClasses: ["m-class-header", "m-class-icon"],

  properties: {
    backTopTrigger: { type: String, value: "double" },
    autoBackTop: { type: Boolean, value: true },
    haptics: { type: Boolean, value: true },
    leftCapsule: { type: Boolean, value: false },
    showHome: { type: Boolean, value: false },
    homeUrl: { type: String, value: "/pages/index/index" },
    capsuleTheme: { type: String, value: "light" },
    safeAreaInsetTop: { type: Boolean, value: true },
    background: { type: String, value: "" },
    titleColor: { type: String, value: "" },
    leftText: { type: String, value: "" },
    subtitle: { type: String, value: "" },
    titleAlign: { type: String, value: "center" },
    variant: { type: String, value: "glass" },
    title: {
      type: String,
      value: "",
    },
    showBack: {
      type: Boolean,
      value: false,
    },
    /** fixed 定位固定顶部 */
    fixed: {
      type: Boolean,
      value: true,
    },
    /** 是否生成等高占位块（方案 B 透底毛玻璃请传 false） */
    placeholder: {
      type: Boolean,
      value: true,
    },
    /** 是否开启毛玻璃背景 */
    glass: {
      type: Boolean,
      value: true,
    },
    bordered: {
      type: Boolean,
      value: true,
    },
    zIndex: {
      type: Number,
      value: 50,
    },
  },

  data: {
    titleSafeSide: 0,
    statusBarHeight: 20,
    navBarHeight: 44,
    totalHeight: 64,
    capsuleRightPadding: 96,
    capsuleHeight: 32,
  },

  lifetimes: {
    detached() {
      lastTaps.delete(this);
      (this as unknown as { _detached?: boolean })._detached = true;
    },
    ready() {
      this.measureHeight();
    },
    attached() {
      lastTaps.delete(this);
      (this as unknown as { _detached?: boolean })._detached = false;
      const metrics = measureNavMetrics();
      metrics.totalHeight =
        (this.data.safeAreaInsetTop ? metrics.statusBarHeight : 0) +
        metrics.navBarHeight;
      this.setData(metrics);
      this.triggerEvent("height-change", { height: metrics.totalHeight });
    },
  },

  observers: {
    backTopTrigger() {
      lastTaps.delete(this);
    },
    "title, subtitle, titleAlign, leftCapsule, showHome"() {
      wx.nextTick(() => {
        if (!(this as unknown as { _detached?: boolean })._detached)
          this.measureTitleSpace();
      });
    },
    safeAreaInsetTop() {
      const height =
        (this.data.safeAreaInsetTop ? this.data.statusBarHeight : 0) +
        this.data.navBarHeight;
      this.setData({ totalHeight: height });
      this.$emit("height-change", { height });
      wx.nextTick(() => {
        if (!(this as unknown as { _detached?: boolean })._detached)
          this.measureHeight();
      });
    },
  },
  methods: {
    noop() {},
    onBarTap() {
      if ((this as unknown as { _detached?: boolean })._detached) return;
      const trigger = this.data.backTopTrigger;
      if (trigger === "none") {
        lastTaps.delete(this);
        return;
      }
      if (trigger === "single") {
        lastTaps.delete(this);
        this._fireBackTop("single");
        return;
      }
      const now = Date.now(),
        previous = lastTaps.get(this);
      if (previous !== undefined && now >= previous && now - previous <= 300) {
        lastTaps.delete(this);
        this._fireBackTop("double");
      } else lastTaps.set(this, now);
    },
    _fireBackTop(trigger: "single" | "double") {
      if (this.data.haptics) {
        try {
          wx.vibrateShort({ type: "light", fail: () => {} });
        } catch {
          /* Unsupported hosts still emit and scroll. */
        }
      }
      this.$emit("back-top", { trigger }, { bubbles: true, composed: true });
      if (this.data.autoBackTop) {
        try {
          wx.pageScrollTo({ scrollTop: 0, duration: 280, fail: () => {} });
        } catch {
          /* Event consumers can handle custom scroll containers. */
        }
      }
    },
    measureTitleSpace() {
      if (typeof this.$allRect !== "function") return;
      void this.$allRect(".m-navbar__inner, .m-navbar__left, .m-navbar__right")
        .then((rects) => {
          if (
            (this as unknown as { _detached?: boolean })._detached ||
            rects.length !== 3
          )
            return;
          const [inner, left, right] = rects;
          const titleSafeSide = Math.ceil(
            Math.max(left.right - inner.left + 8, inner.right - right.left + 8),
          );
          if (
            Number.isFinite(titleSafeSide) &&
            titleSafeSide !== this.data.titleSafeSide
          )
            this.setData({ titleSafeSide });
        })
        .catch(() => {});
    },
    measureHeight() {
      this.measureTitleSpace();
      void this.$rect(".m-navbar")
        .then((rect) => {
          if (
            (this as unknown as { _detached?: boolean })._detached ||
            !rect ||
            !Number.isFinite(rect.height) ||
            rect.height <= 0
          )
            return;
          const height = Math.round(rect.height);
          this.setData({ totalHeight: height });
          this.$emit("height-change", { height });
        })
        .catch(() => {});
    },
    onHomeTap() {
      const url = this.data.homeUrl;
      this.$emit("home", { url });
      if (!url) return;
      wx.switchTab({
        url,
        fail: () => {
          wx.reLaunch({ url, fail: () => {} });
        },
      });
    },
    onBack() {
      this.triggerEvent("back");
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack({ fail: () => {} });
      }
    },
  },
});
