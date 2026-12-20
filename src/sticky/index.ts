import { SuperComponent } from "../common/super-component";
interface StickyState {
  ready: boolean;
  version: number;
  observer?: WechatMiniprogram.IntersectionObserver;
}
const states = new WeakMap<object, StickyState>();
SuperComponent({
  properties: {
    offsetTop: { type: Number, value: 0 },
    zIndex: { type: Number, value: 99 },
    disabled: { type: Boolean, value: false },
  },
  data: { fixed: false, resolvedOffset: 0 },
  lifetimes: {
    attached() {
      states.set(this, { ready: false, version: 0 });
    },
    ready() {
      const state = states.get(this);
      if (state) {
        state.ready = true;
        this._initObserver();
      }
    },
    detached() {
      this._disconnect();
      states.delete(this);
    },
  },
  observers: {
    "offsetTop, disabled"() {
      this._initObserver();
    },
  },
  methods: {
    _disconnect() {
      const state = states.get(this);
      if (state) {
        state.version++;
        state.observer?.disconnect();
        state.observer = undefined;
      }
    },
    _setFixed(fixed: boolean) {
      if (fixed !== this.data.fixed) {
        this.setData({ fixed });
        this.$emit("change", { fixed });
      }
    },
    _initObserver() {
      this._disconnect();
      const top = Number.isFinite(this.data.offsetTop)
        ? Math.max(0, this.data.offsetTop)
        : 0;
      this.setData({ resolvedOffset: top });
      const state = states.get(this);
      if (this.data.disabled) {
        this._setFixed(false);
        return;
      }
      if (
        !state?.ready ||
        typeof this.createIntersectionObserver !== "function"
      )
        return;
      const version = state.version;
      try {
        const observer = this.createIntersectionObserver({
          thresholds: [0, 1],
        });
        state.observer = observer;
        observer
          .relativeToViewport({ top: -top })
          .observe(".m-sticky__sentinel", (res) => {
            if (states.get(this) !== state || version !== state.version) return;
            this._setFixed(
              res.boundingClientRect.top <= top && res.intersectionRatio === 0,
            );
          });
      } catch {
        this._disconnect();
      }
    },
  },
});
