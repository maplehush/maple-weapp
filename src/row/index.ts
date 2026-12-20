import { SuperComponent } from "../common/super-component";

SuperComponent({
  relations: {
    "../col/index": {
      type: "descendant",
      linked(target) {
        this.syncGutter(target);
      },
    },
  },

  properties: {
    /** 列间距（单位 rpx） */
    gutter: { type: Number, value: 0 },
    /** 水平对齐：start | center | end | space-between | space-around */
    justify: { type: String, value: "start" },
    /** 垂直对齐：top | middle | bottom | stretch */
    align: { type: String, value: "top" },
    /** 是否自动换行 */
    wrap: { type: Boolean, value: true },
  },

  data: {
    rowStyle: "",
  },

  observers: {
    gutter(val: number) {
      const half = Number.isFinite(val) && val > 0 ? val / 2 : 0;
      this.setData({
        rowStyle:
          half > 0
            ? `margin-left: -${half}rpx; margin-right: -${half}rpx;`
            : "",
      });
      this.getRelationNodes("../col/index").forEach((col) =>
        this.syncGutter(col),
      );
    },
  },

  methods: {
    syncGutter(target: WechatMiniprogram.Component.TrivialInstance) {
      const gutter = this.data.gutter;
      if (typeof target.setGutter === "function")
        target.setGutter(Number.isFinite(gutter) ? Math.max(0, gutter) : 0);
    },
  },
});
