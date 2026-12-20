import { SuperComponent } from "../common/super-component";

SuperComponent({
  relations: {
    "../grid-item/index": {
      type: "descendant",
      linked() {
        this.syncChildren();
      },
      unlinked() {
        this.syncChildren();
      },
    },
  },

  properties: {
    /** 列数 */
    column: { type: Number, value: 4 },
    /** 格子间距（单位 rpx） */
    gutter: { type: Number, value: 0 },
    /** 是否显示极细边框 */
    border: { type: Boolean, value: true },
    /** 是否将格子固定为正方形 */
    square: { type: Boolean, value: false },
    /** 内容排布方向：vertical | horizontal */
    direction: { type: String, value: "vertical" },
    /** 是否开启点击反馈 */
    clickable: { type: Boolean, value: true },
  },

  data: { resolvedColumn: 4, resolvedGutter: 0 },
  lifetimes: {
    attached() {
      this.syncChildren();
    },
  },
  observers: {
    "column, gutter, border, square, direction, clickable"() {
      this.syncChildren();
    },
  },

  methods: {
    syncChildren() {
      const resolvedColumn = Number.isFinite(this.data.column)
        ? Math.max(1, Math.min(24, Math.floor(this.data.column)))
        : 4;
      const resolvedGutter = Number.isFinite(this.data.gutter)
        ? Math.max(0, this.data.gutter)
        : 0;
      this.setData({ resolvedColumn, resolvedGutter });
      const items = this.getRelationNodes("../grid-item/index");
      const { border, square, direction, clickable, gutter } = this.data;
      items.forEach((child) => {
        child.updateFromParent({
          border,
          square,
          direction,
          clickable,
          hasGutter: resolvedGutter > 0,
        });
      });
    },
  },
});
