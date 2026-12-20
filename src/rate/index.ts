import { SuperComponent } from "../common/super-component";
import type { RectResult } from "../common/utils/rect";
interface RateState {
  version: number;
  rects: RectResult[];
  x?: number;
  last: number;
  touchEnd: number;
  active: boolean;
}
const states = new WeakMap<object, RateState>();
SuperComponent({
  externalClasses: ["m-class-icon", "m-class-text"],
  properties: {
    value: { type: Number, value: 0 },
    count: { type: Number, value: 5 },
    allowHalf: { type: Boolean, value: false },
    size: { type: String, value: "44rpx" },
    gap: { type: String, value: "12rpx" },
    icon: { type: String, value: "star" },
    color: { type: String, value: "#faad14" },
    voidColor: { type: String, value: "" },
    readonly: { type: Boolean, value: false },
    disabled: { type: Boolean, value: false },
    texts: { type: Array, value: [] },
    showText: { type: Boolean, value: false },
  },
  data: {
    items: [] as Array<{ index: number; fill: string }>,
    currentText: "",
  },
  observers: {
    "value, count, texts, allowHalf"() {
      this._syncItems();
    },
    "size, gap, count"() {
      const state = states.get(this);
      if (state) {
        state.rects = [];
        state.version++;
        state.active = false;
      }
    },
    "disabled, readonly"() {
      const state = states.get(this);
      if (state) {
        state.version++;
        state.active = false;
      }
    },
  },
  lifetimes: {
    attached() {
      states.set(this, {
        version: 0,
        rects: [],
        last: -1,
        touchEnd: -Infinity,
        active: false,
      });
      this._syncItems();
    },
    detached() {
      states.delete(this);
    },
  },
  methods: {
    _count() {
      return Number.isFinite(this.data.count)
        ? Math.max(1, Math.min(100, Math.floor(this.data.count)))
        : 5;
    },
    _syncItems() {
      const count = this._count(),
        value = Number.isFinite(this.data.value)
          ? Math.max(0, Math.min(count, this.data.value))
          : 0;
      this.setData({
        items: Array.from({ length: count }, (_, i) => ({
          index: i + 1,
          fill:
            value >= i + 1
              ? "full"
              : this.data.allowHalf && value >= i + 0.5
                ? "half"
                : "empty",
        })),
        currentText: String(this.data.texts[Math.ceil(value) - 1] || ""),
      });
    },
    _emitScore(value: number) {
      const state = states.get(this);
      if (
        !state ||
        this.data.disabled ||
        this.data.readonly ||
        state.last === value
      )
        return;
      state.last = value;
      this.$emit("change", { value });
    },
    _calcScoreByX(x: number) {
      const state = states.get(this);
      if (!state || !Number.isFinite(x) || !state.rects.length) return;
      const rects = state.rects;
      let i = rects.findIndex((rect) => x <= rect.right);
      if (i < 0) i = rects.length - 1;
      const rect = rects[i];
      let next = i + 1;
      if (this.data.allowHalf && x <= rect.left + rect.width / 2)
        next = i + 0.5;
      if (i > 0 && x < rect.left) next = i;
      this._emitScore(Math.min(this._count(), next));
    },
    _measure(version: number) {
      const state = states.get(this);
      void this.$allRect(".m-rate__item")
        .then((rects) => {
          if (
            !state ||
            states.get(this) !== state ||
            state.version !== version ||
            this.data.disabled ||
            this.data.readonly
          )
            return;
          state.rects = rects;
          if (state.x !== undefined) this._calcScoreByX(state.x);
        })
        .catch(() => {});
    },
    onItemTap(e: WechatMiniprogram.TouchEvent) {
      const state = states.get(this);
      if (
        !state ||
        this.data.disabled ||
        this.data.readonly ||
        Date.now() - state.touchEnd < 500
      )
        return;
      state.last = -1;
      if (!this.data.allowHalf) {
        const index = Number(e.currentTarget.dataset.index);
        if (Number.isInteger(index) && index >= 1 && index <= this._count())
          this._emitScore(index);
        return;
      }
      state.x = e.detail.x;
      this._measure(++state.version);
    },
    onTouchStart(e: WechatMiniprogram.TouchEvent) {
      const state = states.get(this);
      if (!state || this.data.disabled || this.data.readonly) return;
      state.active = true;
      state.last = -1;
      state.x = e.touches[0]?.clientX;
      this._measure(++state.version);
    },
    onTouchMove(e: WechatMiniprogram.TouchEvent) {
      const state = states.get(this);
      if (!state?.active || this.data.disabled || this.data.readonly) return;
      state.x = e.touches[0]?.clientX;
      if (state.x !== undefined) this._calcScoreByX(state.x);
    },
    onTouchEnd() {
      const state = states.get(this);
      if (state) {
        state.active = false;
        state.touchEnd = Date.now();
      }
    },
  },
});
