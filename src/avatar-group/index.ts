import { addUnit } from '../common/utils/validator';
import { SuperComponent } from '../common/super-component';

SuperComponent({
  relations: {
    '../avatar/index': {
      type: 'descendant',
      linked() {
        this.updateChildren();
      },
      unlinked() {
        this.updateChildren();
      },
    },
  },

  properties: {
    max: { type: Number, value: 0 },
    size: { type: null, value: 'medium' },
    shape: { type: String, value: 'circle' },
    /** 叠放层级方向：left-up | right-up */
    cascading: { type: String, value: 'right-up' },
    collapseAvatar: { type: String, value: '' },
  },

  data: {
    overflowCount: 0,
    visibleCount: 0,
    overflowSize: '88rpx',
  },

  observers: {
    'max, size, shape, cascading'() {
      this.updateChildren();
    },
  },

  methods: {
    updateChildren() {
      const nodes = this.getRelationNodes('../avatar/index') || [];
      const { max, size, shape, cascading } = this.data;
      const sizeMap: Record<string, string> = {
        small: '64rpx',
        medium: '88rpx',
        large: '120rpx',
      };
      const overflowSize = sizeMap[String(size)] || addUnit(size) || '88rpx';
      const total = nodes.length;
      const limit = Number.isFinite(max) ? Math.max(0, Math.floor(max)) : 0;
      const hasLimit = limit > 0 && total > limit;

      nodes.forEach((node, index) => {
        const hidden = hasLimit && index >= limit;
        const zIndex = cascading === 'left-up' ? total - index : index + 1;
        node.syncFromGroup({
          inGroup: true,
          isFirst: index === 0,
          hidden,
          zIndex,
          size,
          shape,
        });
      });

      this.setData({
        overflowSize,
        overflowCount: hasLimit ? total - limit : 0,
        visibleCount: hasLimit ? limit : total,
      });
    },

    onMoreTap() {
      this.$emit('more-click', { count: this.data.overflowCount });
    },
  },
});
