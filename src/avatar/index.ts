import { SuperComponent } from '../common/super-component';
import { addUnit } from '../common/utils/validator';

export type AvatarSize = 'small' | 'medium' | 'large';
export type AvatarShape = 'circle' | 'round';

const SIZE_MAP: Record<AvatarSize, string> = {
  small: '64rpx',
  medium: '88rpx',
  large: '120rpx',
};

SuperComponent({
  properties: {
    stacked: { type: Boolean, value: false },
    src: {
      type: String,
      value: '',
    },
    /** 无图或加载失败时展示的文字（建议 1~2 字） */
    alt: {
      type: String,
      value: '',
    },
    /** 无图且无 alt 时的兜底图标 */
    icon: {
      type: String,
      value: 'sparkles',
    },
    /** 支持 small / medium / large 或自定义尺寸如 100rpx */
    size: {
      type: null,
      value: 'medium',
    },
    shape: {
      type: String,
      value: 'circle' as AvatarShape,
    },
  },

  data: {
    failed: false,
    computedSize: '88rpx',
    computedIconSize: '38.72rpx',
  },

  observers: {
    src() {
      if (this.data.failed) {
        this.setData({ failed: false });
      }
    },
    size(val: string | number) {
      if (
        typeof val === 'string' &&
        Object.prototype.hasOwnProperty.call(SIZE_MAP, val)
      ) {
        const size = SIZE_MAP[val as AvatarSize];
        this.setData({
          computedSize: size,
          computedIconSize: `calc(${size} * 0.44)`,
        });
        return;
      }
      const size = addUnit(val) || '88rpx';
      this.setData({
        computedSize: size,
        computedIconSize: `calc(${size} * 0.44)`,
      });
    },
  },

  methods: {
    onError(e: WechatMiniprogram.ImageError) {
      this.setData({ failed: true });
      this.triggerEvent('error', e.detail);
    },
    onTap() {
      this.triggerEvent('click');
    },
  },
});
