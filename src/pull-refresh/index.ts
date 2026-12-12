import { SuperComponent } from '../common/super-component';

type RefreshStatus = 'idle' | 'pulling' | 'ready' | 'refreshing' | 'done';

SuperComponent<
  {
    status: RefreshStatus;
    triggered: boolean;
    innerScrollTop: number;
  },
  {
    loading: { type: BooleanConstructor; value: boolean };
    height: { type: StringConstructor; value: string };
    offsetTop: { type: NumberConstructor; value: number };
    threshold: { type: NumberConstructor; value: number };
    lowerThreshold: { type: NumberConstructor; value: number };
    pullingText: { type: StringConstructor; value: string };
    readyText: { type: StringConstructor; value: string };
    refreshingText: { type: StringConstructor; value: string };
    doneText: { type: StringConstructor; value: string };
  },
  {
    scrollToTop: () => void;
    onPulling: (e: WechatMiniprogram.CustomEvent<{ dy?: number }>) => void;
    onRefresh: () => void;
    onRestore: () => void;
    onAbort: () => void;
    onScroll: (e: WechatMiniprogram.ScrollViewScroll) => void;
    onScrollToLower: () => void;
  },
  {
    _doneTimer: ReturnType<typeof setTimeout> | null;
    _scrollTopTick: number;
  }
>({
  properties: {
    /** 由外部控制的刷新态，变为 false 时自动播放完成提示并回弹 */
    loading: {
      type: Boolean,
      value: false,
    },
    /** 容器高度，建议传入 calc(100vh - xxpx) */
    height: {
      type: String,
      value: '100vh',
    },
    offsetTop: {
      type: Number,
      value: 0,
    },
    threshold: {
      type: Number,
      value: 56,
    },
    lowerThreshold: {
      type: Number,
      value: 140,
    },
    pullingText: {
      type: String,
      value: '下拉刷新',
    },
    readyText: {
      type: String,
      value: '松开立即刷新',
    },
    refreshingText: {
      type: String,
      value: '正在刷新...',
    },
    doneText: {
      type: String,
      value: '已更新最新内容',
    },
  },

  data: {
    status: 'idle',
    triggered: false,
    innerScrollTop: 0,
  },

  observers: {
    loading(val: boolean) {
      if (this._doneTimer) {
        clearTimeout(this._doneTimer);
        this._doneTimer = null;
      }

      if (val) {
        this.setData({ triggered: true, status: 'refreshing' });
      } else if (this.data.triggered) {
        this.setData({ status: 'done' });
        this._doneTimer = setTimeout(() => {
          this.setData({ triggered: false, status: 'idle' });
          this._doneTimer = null;
        }, 360);
      }
    },
  },

  lifetimes: {
    detached() {
      if (this._doneTimer) {
        clearTimeout(this._doneTimer);
        this._doneTimer = null;
      }
    },
  },

  methods: {
    /** 供外部页面调用的平滑回顶方法 */
    scrollToTop() {
      // 交替 0 与 0.01 确保多次触发都能命中原生动画回顶
      this._scrollTopTick = this._scrollTopTick ? 0 : 0.01;
      this.setData({ innerScrollTop: this._scrollTopTick });
    },

    onPulling(e) {
      if (this.data.status === 'refreshing' || this.data.status === 'done') return;
      const dy = e.detail?.dy ?? 0;
      const nextStatus: RefreshStatus = dy <= 2 ? 'idle' : dy >= this.data.threshold ? 'ready' : 'pulling';
      if (nextStatus !== this.data.status) {
        this.setData({ status: nextStatus });
      }
    },

    onAbort() {
      if (this.data.status === 'pulling' || this.data.status === 'ready') {
        this.setData({ status: 'idle' });
      }
    },

    onRefresh() {
      if (this.data.status === 'refreshing') return;
      this.setData({ triggered: true, status: 'refreshing' });
      this.$emit('refresh', {});
    },

    onRestore() {
      if (this.data.status !== 'idle') {
        this.setData({ status: 'idle' });
      }
    },

    onScroll(e) {
      this.$emit('scroll', { scrollTop: e.detail.scrollTop });
    },

    onScrollToLower() {
      this.$emit('scroll-to-lower', {});
    },
  },
});
