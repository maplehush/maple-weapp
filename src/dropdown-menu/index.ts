import { SuperComponent } from "../common/super-component";
interface MenuBarItem {
  index: number;
  title: string;
  disabled: boolean;
}
type MenuChild = WechatMiniprogram.Component.TrivialInstance & {
  data: { disabled: boolean };
  getDisplayTitle(): string;
  toggle(
    show: boolean,
    cfg?: {
      top: number;
      zIndex: number;
      closeOnClickOverlay: boolean;
      duration: number;
    },
  ): void;
};
const states = new WeakMap<object, { version: number; active?: MenuChild }>();
SuperComponent({
  relations: {
    "../dropdown-item/index": {
      type: "descendant",
      linked() {
        this.updateItems();
      },
      unlinked() {
        this.updateItems();
      },
    },
  },
  properties: {
    zIndex: { type: Number, value: 1100 },
    closeOnClickOverlay: { type: Boolean, value: true },
    duration: { type: Number, value: 220 },
  },
  data: { barItems: [] as MenuBarItem[], activeIndex: -1 },
  lifetimes: {
    attached() {
      states.set(this, { version: 0 });
      this.updateItems();
    },
    detached() {
      this.close();
      states.delete(this);
    },
  },
  pageLifetimes: {
    hide() {
      this.close();
    },
    resize() {
      this.close();
    },
  },
  methods: {
    updateItems() {
      const children = this.getRelationNodes(
        "../dropdown-item/index",
      ) as MenuChild[];
      const state = states.get(this);
      const index = state?.active ? children.indexOf(state.active) : -1;
      if (state?.active && (index < 0 || state.active.data.disabled))
        this.close();
      this.setData({
        barItems: children.map((child, index) => ({
          index,
          title: child.getDisplayTitle(),
          disabled: Boolean(child.data.disabled),
        })),
        activeIndex: state?.active ? index : -1,
      });
    },
    onBarTap(e: WechatMiniprogram.BaseEvent) {
      const state = states.get(this),
        index = Number(e.currentTarget.dataset.index);
      if (!state || !Number.isInteger(index)) return;
      const children = this.getRelationNodes(
        "../dropdown-item/index",
      ) as MenuChild[];
      const child = children[index];
      if (!child || child.data.disabled) return;
      if (state.active === child) {
        this.close();
        return;
      }
      // Close the previous panel before measuring; a later tap/close supersedes this request.
      this.close();
      state.active = child;
      const version = ++state.version;
      void this.$rect(".m-dropdown-menu__bar")
        .then((rect) => {
          if (
            states.get(this) !== state ||
            state.version !== version ||
            !rect ||
            child.data.disabled
          )
            return;
          const current = this.getRelationNodes(
            "../dropdown-item/index",
          ) as MenuChild[];
          const activeIndex = current.indexOf(child);
          if (activeIndex < 0) {
            this.close();
            return;
          }
          child.toggle(true, {
            top: rect.bottom,
            zIndex: this.data.zIndex,
            closeOnClickOverlay: this.data.closeOnClickOverlay,
            duration: this.data.duration,
          });
          this.setData({ activeIndex });
        })
        .catch(() => {
          if (states.get(this) === state && state.version === version)
            this.close();
        });
    },
    close() {
      const state = states.get(this);
      if (state) {
        state.version++;
        state.active = undefined;
      }
      (this.getRelationNodes("../dropdown-item/index") as MenuChild[]).forEach(
        (child) => child.toggle(false),
      );
      if (this.data.activeIndex !== -1) this.setData({ activeIndex: -1 });
    },
  },
});
