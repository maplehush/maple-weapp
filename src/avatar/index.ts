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
  relations: {
    '../avatar-group/index': {
      type: 'ancestor',
      unlinked() {
        this.syncFromGroup({
          inGroup: false,
          isFirst: true,
          hidden: false,
          zIndex: 0,
          size: '',
          shape: '',
        });
      },
    },
  },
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
    inGroup: false,
    groupFirst: true,
    groupHidden: false,
    groupZIndex: 0,
    groupSize: '' as string | number,
    groupShape: '',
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
    'size, groupSize, inGroup'() {
      this.syncSize();
    },
  },

  methods: {
    syncSize() {
      const val = this.data.inGroup ? this.data.groupSize : this.data.size;
      const size =
        typeof val === 'string' &&
        Object.prototype.hasOwnProperty.call(SIZE_MAP, val)
          ? SIZE_MAP[val as AvatarSize]
          : addUnit(val) || '88rpx';
      this.setData({
        computedSize: size,
        computedIconSize: `calc(${size} * 0.44)`,
      });
    },
    syncFromGroup(cfg: {
      inGroup: boolean;
      isFirst: boolean;
      hidden: boolean;
      zIndex: number;
      size: string | number;
      shape: string;
    }) {
      this.setData({
        inGroup: cfg.inGroup,
        groupFirst: cfg.isFirst,
        groupHidden: cfg.hidden,
        groupZIndex: cfg.zIndex,
        groupSize: cfg.size,
        groupShape: cfg.shape,
      });
      this.syncSize();
    },
    onError(e: WechatMiniprogram.ImageError) {
      this.setData({ failed: true });
      this.triggerEvent('error', e.detail);
    },
    onTap() {
      this.triggerEvent('click');
    },
  },
});
