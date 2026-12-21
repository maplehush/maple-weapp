import { SuperComponent } from '../common/super-component';
import { getRect } from '../common/utils/rect';
import { addUnit } from '../common/utils/validator';

const mounted = new WeakSet<object>();

export type MScrollListDirection = 'vertical' | 'horizontal';

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-footer'],

  properties: {
    /** 滚动方向：vertical（默认，纵向）| horizontal（横向） */
    direction: {
      type: String,
      value: 'vertical',
    },
    /** 容器高度（vertical 模式建议必传，如 480rpx / 60vh；horizontal 可不传自适应） */
    height: {
      type: null,
      value: '',
    },
    /** 容器宽度（默认 100%） */
    width: {
      type: null,
      value: '100%',
    },
    /** 是否显示底部进度指示条（仅 direction === 'horizontal' 时生效，vertical 下恒不显示） */
    indicator: {
      type: Boolean,
      value: true,
    },
    /** 指示条轨道总宽（rpx） */
    indicatorWidth: {
      type: Number,
      value: 80,
    },
    /** 指示条高亮滑块宽（rpx） */
    indicatorBarWidth: {
      type: Number,
      value: 32,
    },
    /** 指示条轨道底色 */
    indicatorColor: {
      type: String,
      value: '',
    },
    /** 指示条高亮色 */
    indicatorActiveColor: {
      type: String,
      value: '',
    },
    /** 是否显示原生滚动条 */
    showScrollbar: {
      type: Boolean,
      value: false,
    },
    /** 是否开启边缘回弹（iOS） */
    bounces: {
      type: Boolean,
      value: true,
    },
    /** 距首端多远时触发 upper/top/left 事件（px） */
    upperThreshold: {
      type: Number,
      value: 50,
    },
    /** 距末端多远时触发 lower/bottom/right 事件（px） */
    lowerThreshold: {
      type: Number,
      value: 50,
    },
    /** 是否开启平滑滚动动画 */
    scrollWithAnimation: {
      type: Boolean,
      value: true,
    },
  },

  data: {
    isHorizontal: false,
    showIndicatorBar: false,
    containerWidth: 0,
    computedHeight: '',
    computedWidth: '100%',
    innerScrollTop: 0,
    innerScrollLeft: 0,
  },

  observers: {
    'direction, indicator, height, width'(
      direction: MScrollListDirection,
      indicator: boolean,
      height: string | number,
      width: string | number
    ) {
      const isHorizontal = direction === 'horizontal';
      // 核心约束：纵向模式下强制不显示底部指示条
      const showIndicatorBar = isHorizontal && Boolean(indicator);

      this.setData({
        isHorizontal,
        showIndicatorBar,
        computedHeight: addUnit(height) || '',
        computedWidth: addUnit(width) || '100%',
      });

      if (showIndicatorBar) {
        this.measureContainer();
      }
    },
  },

  lifetimes: {
    attached() { mounted.add(this); },
    detached() { mounted.delete(this); },
    ready() {
      if (this.data.showIndicatorBar) {
        this.measureContainer();
      }
    },
  },

  methods: {
    async measureContainer() {
      if (!mounted.has(this)) return;
      const rect = await getRect(this, '.m-scroll-list__view');
      if (mounted.has(this) && this.data.showIndicatorBar && rect && rect.width > 0) {
        this.setData({ containerWidth: rect.width });
      }
    },

    onScroll(detail: WechatMiniprogram.ScrollViewScroll['detail']) {
      this.$emit('scroll', detail);
    },

    onScrollToUpper() {
      if (this.data.isHorizontal) {
        this.$emit('left', {});
      } else {
        this.$emit('top', {});
      }
      this.$emit('upper', { direction: this.data.direction });
    },

    onScrollToLower() {
      if (this.data.isHorizontal) {
        this.$emit('right', {});
      } else {
        this.$emit('bottom', {});
      }
      this.$emit('lower', { direction: this.data.direction });
    },

    /** 对外方法：滚动到起点 */
    scrollToStart() {
      this.scrollTo(0);
    },

    /** 对外方法：滚动到指定像素位置 */
    scrollTo(offset: number) {
      const value = Number(offset);
      const safeOffset = Number.isFinite(value) ? Math.max(0, value) : 0;
      if (this.data.isHorizontal) {
        this.setData({ innerScrollLeft: this.data.innerScrollLeft === safeOffset ? safeOffset + 0.01 : safeOffset });
      } else {
        this.setData({ innerScrollTop: this.data.innerScrollTop === safeOffset ? safeOffset + 0.01 : safeOffset });
      }
    },
  },
});
