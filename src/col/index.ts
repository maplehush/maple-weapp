import { SuperComponent } from "../common/super-component";

const gutters = new WeakMap<object, number>();

SuperComponent({
  relations: {
    "../row/index": {
      type: "ancestor",
    },
  },

  properties: {
    /** 栅格占位格数（1 ~ 24） */
    span: { type: Number, value: 0 },
    /** 左侧间隔格数（0 ~ 23） */
    offset: { type: Number, value: 0 },
  },

  data: {
    colStyle: "",
  },

  observers: {
    "span, offset"() {
      this.updateStyle();
    },
  },

  lifetimes: {
    detached() {
      gutters.delete(this);
    },
    attached() {
      this.updateStyle();
    },
  },

  methods: {
    setGutter(gutter: number) {
      gutters.set(this, Number.isFinite(gutter) ? Math.max(0, gutter) : 0);
      this.updateStyle();
    },

    updateStyle() {
      const span = Number.isFinite(this.data.span)
        ? Math.max(0, Math.min(24, Math.floor(this.data.span)))
        : 0;
      const offset = Number.isFinite(this.data.offset)
        ? Math.max(0, Math.min(23, Math.floor(this.data.offset)))
        : 0;
      const half = (gutters.get(this) || 0) / 2;

      const styles: string[] = [];
      if (span > 0) {
        const pct = `${(span / 24) * 100}%`;
        styles.push(`flex: 0 0 ${pct};`, `max-width: ${pct};`);
      } else {
        styles.push("flex: 1 1 0%;", "max-width: 100%;");
      }
      if (offset > 0) {
        styles.push(`margin-left: ${(offset / 24) * 100}%;`);
      }
      if (half > 0) {
        styles.push(`padding-left: ${half}rpx;`, `padding-right: ${half}rpx;`);
      }

      this.setData({ colStyle: styles.join(" ") });
    },
  },
});
