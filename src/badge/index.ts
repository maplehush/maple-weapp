import { SuperComponent } from '../common/super-component';

SuperComponent({
  externalClasses: ['m-class-content'],
  properties: {
    standalone: { type: Boolean, value: false },
    /** 展示的数字或文案 */
    count: {
      type: null,
      value: '',
    },
    /** 是否仅展示小红点 */
    dot: {
      type: Boolean,
      value: false,
    },
    /** 封顶数字，超出显示 maxCount+ */
    maxCount: {
      type: Number,
      value: 99,
    },
    /** 数值为 0 时是否展示 */
    showZero: {
      type: Boolean,
      value: false,
    },
    /** 自定义徽标背景色 */
    color: {
      type: String,
      value: '',
    },
    /** 位置偏移 [right, top]，单位 rpx，如 [-8, 8] */
    offset: {
      type: Array,
      value: [] as number[],
    },
  },

  data: {
    visible: false,
    displayCount: '',
    offsetStyle: '',
  },

  observers: {
    'count, dot, maxCount, showZero'(
      count: string | number | null,
      dot: boolean,
      maxCount: number,
      showZero: boolean,
    ) {
      if (dot) {
        this.setData({ visible: true, displayCount: '' });
        return;
      }

      if (count === null || count === undefined || count === '') {
        this.setData({ visible: false, displayCount: '' });
        return;
      }

      const num = Number(count);
      if (!Number.isNaN(num)) {
        if (num <= 0 && !showZero) {
          this.setData({ visible: false, displayCount: '' });
          return;
        }
        const displayCount = num > maxCount ? `${maxCount}+` : String(num);
        this.setData({ visible: true, displayCount });
        return;
      }

      this.setData({ visible: true, displayCount: String(count) });
    },

    offset(val: number[]) {
      if (
        !Array.isArray(val) ||
        val.length < 2 ||
        !Number.isFinite(val[0]) ||
        !Number.isFinite(val[1])
      ) {
        this.setData({ offsetStyle: '' });
        return;
      }
      const [x, y] = val;
      this.setData({
        offsetStyle: `transform: translate(calc(50% + ${x}rpx), calc(-50% + ${y}rpx));`,
      });
    },
  },
});
