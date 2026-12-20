import { SuperComponent } from "../common/super-component";
const states = new WeakMap<
  object,
  { version: number; suppressUntil: number }
>();
SuperComponent({
  properties: {
    disabled: { type: Boolean, value: false },
    asyncClose: { type: Boolean, value: false },
  },
  data: { leftWidth: 0, rightWidth: 0, offset: 0, resetId: 0, wxsConfig: {} },
  observers: {
    disabled() {
      if (this.data.disabled) this.close();
      this._publishConfig();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, { version: 0, suppressUntil: 0 });
      this._publishConfig();
    },
    ready() {
      this._measureSlots();
    },
    detached() {
      states.delete(this);
    },
  },
  pageLifetimes: {
    show() {
      this._measureSlots();
    },
    resize() {
      this._measureSlots();
    },
  },
  methods: {
    _publishConfig() {
      this.setData({
        wxsConfig: {
          resetId: this.data.resetId,
          disabled: this.data.disabled,
          leftWidth: this.data.leftWidth,
          rightWidth: this.data.rightWidth,
          offset: this.data.offset,
        },
      });
    },
    _measureSlots() {
      const state = states.get(this);
      if (!state) return;
      const version = ++state.version;
      void Promise.all([
        this.$rect(".m-swipe-cell__left"),
        this.$rect(".m-swipe-cell__right"),
      ])
        .then(([left, right]) => {
          if (states.get(this) !== state || state.version !== version) return;
          const leftWidth = Math.max(0, left?.width || 0),
            rightWidth = Math.max(0, right?.width || 0);
          this.setData({
            leftWidth,
            rightWidth,
            offset: Math.max(
              -rightWidth,
              Math.min(leftWidth, this.data.offset),
            ),
          });
          this._publishConfig();
        })
        .catch(() => {});
    },
    onGestureStart() {
      this._measureSlots();
    },
    onSwipeFinish(e: { offset: number; moved?: boolean }) {
      const state = states.get(this);
      if (!state) return;
      if (e.moved) state.suppressUntil = Date.now() + 350;
      if (this.data.disabled) return;
      const offset = Number.isFinite(e.offset)
        ? Math.max(
            -this.data.rightWidth,
            Math.min(this.data.leftWidth, e.offset),
          )
        : 0;
      const old = this.data.offset;
      this.setData({ offset });
      this._publishConfig();
      if (offset === old) return;
      if (offset)
        this.$emit("open", { position: offset > 0 ? "left" : "right" });
      else this.$emit("close");
    },
    onCellTap() {
      if (
        this.data.disabled ||
        Date.now() < (states.get(this)?.suppressUntil || 0)
      )
        return;
      if (this.data.offset !== 0 && !this.data.asyncClose) {
        this.close();
        return;
      }
      this.$emit("click", { position: "cell" });
    },
    onActionTap(e: WechatMiniprogram.BaseEvent) {
      if (
        this.data.disabled ||
        Date.now() < (states.get(this)?.suppressUntil || 0)
      )
        return;
      const position = e.currentTarget.dataset.position;
      this.$emit("click", { position });
      if (!this.data.asyncClose) this.close();
    },
    close() {
      const old = this.data.offset;
      this.setData({ offset: 0, resetId: this.data.resetId + 1 });
      // A config object forces WXS to settle even if the last committed offset was already zero.
      this._publishConfig();
      if (old !== 0) this.$emit("close");
    },
  },
});
