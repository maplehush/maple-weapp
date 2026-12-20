import { SuperComponent } from "../common/super-component";
const states = new WeakMap<object, { scroll: number; version: number }>();
SuperComponent({
  relations: {
    "../side-bar-item/index": {
      type: "descendant",
      linked() {
        this.updateChildren();
      },
      unlinked() {
        this.updateChildren();
      },
    },
  },
  properties: {
    value: { type: null, value: 0 },
    width: { type: String, value: "196rpx" },
  },
  data: { scrollIntoViewId: "", scrollTop: 0 },
  observers: {
    value() {
      this.updateChildren();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, { scroll: 0, version: 0 });
    },
    ready() {
      this.updateChildren();
    },
    detached() {
      states.delete(this);
    },
  },
  pageLifetimes: {
    resize() {
      this.updateChildren();
    },
  },
  methods: {
    updateChildren() {
      const items = this.getRelationNodes("../side-bar-item/index"),
        current = this.data.value;
      let activeIdx = -1;
      items.forEach((child, idx) => {
        const raw = (child.data as { value: string | number | null }).value;
        const value = raw !== "" && raw !== null ? raw : idx;
        if (value === current) activeIdx = idx;
      });
      items.forEach((child, idx) =>
        child.updateState({
          index: idx,
          active: idx === activeIdx,
          isPrevActive: activeIdx >= 0 && idx === activeIdx - 1,
          isNextActive: activeIdx >= 0 && idx === activeIdx + 1,
        }),
      );
      this.setData({
        scrollIntoViewId: activeIdx >= 0 ? `m-side-bar-item-${activeIdx}` : "",
      });
      const state = states.get(this);
      if (!state) return;
      const version = ++state.version;
      if (activeIdx < 0) return;
      wx.nextTick(() => {
        if (states.get(this) !== state || state.version !== version) return;
        const scroll = state.scroll;
        void Promise.all([
          this.$rect(".m-side-bar"),
          items[activeIdx].$rect(".m-side-bar-item"),
        ])
          .then(([container, item]) => {
            if (
              states.get(this) !== state ||
              state.version !== version ||
              state.scroll !== scroll ||
              !container ||
              !item
            )
              return;
            const target = Math.max(
              0,
              scroll +
                item.top -
                container.top -
                (container.height - item.height) / 2,
            );
            this.setData({
              scrollTop:
                target === this.data.scrollTop ? target + 0.01 : target,
            });
          })
          .catch(() => {});
      });
    },
    onScroll(e: WechatMiniprogram.ScrollViewScroll) {
      const state = states.get(this);
      if (state) state.scroll = e.detail.scrollTop;
    },
    onItemSelect(value: string | number, label: string) {
      if (value !== this.data.value) this.$emit("change", { value, label });
    },
  },
});
