import { SuperComponent } from '../common/super-component';

SuperComponent({
  properties: {
    loading: { type: Boolean, value: true },
    rows: { type: Number, value: 3 },
    animated: { type: Boolean, value: true },
  },
  data: { rowKeys: [0, 1, 2] },
  observers: {
    rows(rows: number) {
      const count = Number.isFinite(rows) ? Math.min(20, Math.max(0, Math.floor(rows))) : 3;
      this.setData({ rowKeys: Array.from({ length: count }, (_, index) => index) });
    },
  },
});
