import { SuperComponent } from '../common/super-component';
import { addUnit } from '../common/utils/validator';

export type SwiperIndicatorType = 'dots' | 'dots-bar' | 'fraction' | 'none';

export interface SwiperItem {
  url: string;
  title?: string;
}

function clampIndex(value: number, length: number): number {
  return Number.isFinite(value)
    ? Math.max(0, Math.min(Math.trunc(value), length - 1))
    : 0;
}

SuperComponent({
  externalClasses: ['m-class-active'],
  properties: {
    list: {
      type: Array,
      value: [] as Array<string | SwiperItem>,
    },
    current: {
      type: Number,
      value: 0,
    },
    autoplay: {
      type: Boolean,
      value: true,
    },
    interval: {
      type: Number,
      value: 4000,
    },
    circular: {
      type: Boolean,
      value: true,
    },
    height: {
      type: null,
      value: '340rpx',
    },
    radius: {
      type: null,
      value: '24rpx',
    },
    /** 指示器风格：dots | dots-bar | fraction | none */
    indicator: {
      type: String,
      value: 'dots-bar' as SwiperIndicatorType,
    },
    previousMargin: {
      type: String,
      value: '0rpx',
    },
    nextMargin: {
      type: String,
      value: '0rpx',
    },
  },

  data: {
    innerCurrent: 0,
    peek: false,
    normalizedList: [] as SwiperItem[],
    computedHeight: '340rpx',
    computedRadius: '24rpx',
  },

  observers: {
    current(val: number) {
      const innerCurrent = clampIndex(val, this.data.normalizedList.length);
      if (innerCurrent !== this.data.innerCurrent)
        this.setData({ innerCurrent });
    },
    list(val: Array<string | SwiperItem>) {
      const normalizedList = (Array.isArray(val) ? val : [])
        .map((item) => (typeof item === 'string' ? { url: item } : item))
        .filter((item) => typeof item?.url === 'string' && item.url.length > 0);
      const index = this.data.normalizedList.length
        ? this.data.innerCurrent
        : this.data.current;
      this.setData({
        normalizedList,
        innerCurrent: clampIndex(index, normalizedList.length),
      });
    },
    'previousMargin, nextMargin'(previous: string, next: string) {
      this.setData({
        peek: [previous, next].some((margin) => parseFloat(margin) > 0),
      });
    },
    height(val: string | number) {
      this.setData({ computedHeight: addUnit(val) || '340rpx' });
    },
    radius(val: string | number) {
      this.setData({ computedRadius: addUnit(val) || '0rpx' });
    },
  },

  methods: {
    onChange(e: WechatMiniprogram.SwiperChange) {
      const cur = e.detail.current;
      if (!this.data.normalizedList[cur]) return;
      this.setData({ innerCurrent: cur });
      this.triggerEvent('change', { current: cur, source: e.detail.source });
    },

    onItemTap(e: WechatMiniprogram.BaseEvent) {
      const index = Number(e.currentTarget.dataset.index);
      const item = this.data.normalizedList[index];
      if (item) this.triggerEvent('click', { index, item });
    },
  },
});
