import { SuperComponent } from '../common/super-component';
import { addUnit } from '../common/utils/validator';

export type ProgressTheme = 'line' | 'circle';
export type ProgressStatus = 'default' | 'success' | 'warning' | 'error';

SuperComponent({
  properties: {
    percentage: {
      type: Number,
      value: 0,
    },
    theme: {
      type: String,
      value: 'line' as ProgressTheme,
    },
    status: {
      type: String,
      value: 'default' as ProgressStatus,
    },
    showInfo: {
      type: Boolean,
      value: true,
    },
    strokeWidth: {
      type: null,
      value: '12rpx',
    },
    /** 环形进度条直径 */
    size: {
      type: null,
      value: '160rpx',
    },
    color: {
      type: String,
      value: '',
    },
    trackColor: {
      type: String,
      value: '',
    },
  },

  data: {
    clamped: 0,
    computedStroke: '12rpx',
    computedSize: '160rpx',
  },

  observers: {
    percentage(val: number) {
      const n = Number(val);
      const clamped = !Number.isFinite(n) ? 0 : Math.min(100, Math.max(0, Math.round(n)));
      if (clamped !== this.data.clamped) {
        this.setData({ clamped });
      }
    },
    strokeWidth(val: string | number) {
      this.setData({ computedStroke: addUnit(val) || '12rpx' });
    },
    size(val: string | number) {
      this.setData({ computedSize: addUnit(val) || '160rpx' });
    },
  },
});
