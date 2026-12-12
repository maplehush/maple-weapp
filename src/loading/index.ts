import { SuperComponent } from '../common/super-component';
import { addUnit } from '../common/utils/validator';

export type LoadingTheme = 'circular' | 'aurora';
export type LoadingLayout = 'horizontal' | 'vertical';

SuperComponent({
  properties: {
    text: {
      type: String,
      value: '',
    },
    theme: {
      type: String,
      value: 'circular' as LoadingTheme,
    },
    layout: {
      type: String,
      value: 'horizontal' as LoadingLayout,
    },
    size: {
      type: null,
      value: '40rpx',
    },
    color: {
      type: String,
      value: '',
    },
  },

  data: {
    computedSize: '40rpx',
  },

  observers: {
    size(val: string | number) {
      this.setData({ computedSize: addUnit(val) || '40rpx' });
    },
  },
});
