import { SuperComponent } from '../common/super-component';

SuperComponent({
  properties: {
    loading: { type: Boolean, value: true },
    preset: { type: String, value: 'text' },
    animation: { type: String, value: 'shimmer' },
    rows: { type: Number, value: 3 },
    animated: { type: Boolean, value: true },
    avatar: { type: Boolean, value: false },
    avatarShape: { type: String, value: 'circle' },
    title: { type: Boolean, value: true },
    image: { type: Boolean, value: false },
  },
  data: { rowList: [0, 1, 2] },
  observers: {
    rows(rows: number) {
      const count = Number.isFinite(rows)
        ? Math.min(20, Math.max(0, Math.floor(rows)))
        : 3;
      this.setData({
        rowList: Array.from({ length: count }, (_, index) => index),
      });
    },
  },
});
