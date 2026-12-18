import { SuperComponent } from '../common/super-component';

interface NavMetrics {
  statusBarHeight: number;
  navBarHeight: number;
  totalHeight: number;
  capsuleRightPadding: number;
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
  };
}

SuperComponent({
  externalClasses: ['m-class-header', 'm-class-icon'],

  properties: {
    subtitle: { type: String, value: '' },
    titleAlign: { type: String, value: 'center' },
    variant: { type: String, value: 'glass' },
    title: {
      type: String,
      value: '',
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
    statusBarHeight: 20,
    navBarHeight: 44,
    totalHeight: 64,
    capsuleRightPadding: 96,
  },

  lifetimes: {
    detached() {
      (this as unknown as { _detached?: boolean })._detached = true;
    },
    ready() {
      this.measureHeight();
    },
    attached() {
      (this as unknown as { _detached?: boolean })._detached = false;
      const metrics = measureNavMetrics();
      this.setData(metrics);
      this.triggerEvent('height-change', { height: metrics.totalHeight });
    },
  },

  methods: {
    measureHeight() {
      void this.$rect('.m-navbar')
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
          this.$emit('height-change', { height });
        })
        .catch(() => {});
    },
    onBack() {
      this.triggerEvent('back');
      const pages = getCurrentPages();
      if (pages.length > 1) {
        wx.navigateBack({ fail: () => {} });
      }
    },
  },
});
