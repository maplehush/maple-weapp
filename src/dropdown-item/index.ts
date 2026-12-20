import { SuperComponent } from "../common/super-component";
export interface MDropdownOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}
const states = new WeakMap<
  object,
  { version: number; startedAt?: number; timer?: ReturnType<typeof setTimeout> }
>();
SuperComponent({
  relations: { "../dropdown-menu/index": { type: "ancestor" } },
  properties: {
    title: { type: String, value: "" },
    value: { type: null, value: "" },
    options: { type: Array, value: [] },
    disabled: { type: Boolean, value: false },
  },
  data: {
    visible: false,
    active: false,
    top: 0,
    zIndex: 1100,
    closeOnClickOverlay: true,
    duration: 220,
  },
  observers: {
    "title, value, options, disabled"() {
      const [parent] = this.getRelationNodes("../dropdown-menu/index");
      parent?.updateItems();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, { version: 0 });
    },
    detached() {
      const state = states.get(this);
      if (state?.timer !== undefined) clearTimeout(state.timer);
      states.delete(this);
    },
  },
  methods: {
    getDisplayTitle(): string {
      return (
        this.data.title ||
        ((this.data.options || []) as MDropdownOption[]).find(
          (o) => o.value === this.data.value,
        )?.label ||
        ""
      );
    },
    toggle(
      show: boolean,
      cfg?: {
        top: number;
        zIndex: number;
        closeOnClickOverlay: boolean;
        duration: number;
      },
    ) {
      const state = states.get(this);
      if (!state) return;
      const version = ++state.version;
      if (state.timer !== undefined) clearTimeout(state.timer);
      state.timer = undefined;
      if (show && !this.data.disabled) {
        const duration = cfg?.duration ?? this.data.duration;
        this.setData(
          {
            visible: true,
            active: false,
            top: cfg?.top ?? this.data.top,
            zIndex: cfg?.zIndex ?? this.data.zIndex,
            closeOnClickOverlay:
              cfg?.closeOnClickOverlay ?? this.data.closeOnClickOverlay,
            duration: Number.isFinite(duration) ? Math.max(0, duration) : 220,
          },
          () => {
            state.timer = setTimeout(() => {
              if (states.get(this) === state && state.version === version) {
                state.timer = undefined;
                this.setData({ active: true });
              }
            }, 32);
          },
        );
      } else if (this.data.visible) {
        state.startedAt = Date.now();
        this.setData({ active: false });
        state.timer = setTimeout(() => {
          if (states.get(this) === state && state.version === version) {
            state.timer = undefined;
            this._finishLeave();
          }
        }, this.data.duration + 120);
      }
    },
    _finishLeave() {
      const state = states.get(this);
      if (!state || !this.data.visible || this.data.active) return;
      if (state.timer !== undefined) clearTimeout(state.timer);
      state.timer = undefined;
      this.setData({ visible: false });
      this.$emit("after-leave");
    },
    onTransitionEnd(event: WechatMiniprogram.CustomEvent) {
      if (event.target.id !== event.currentTarget.id) return;
      const state = states.get(this);
      if (
        !state ||
        state.startedAt === undefined ||
        Date.now() - state.startedAt < this.data.duration - 16
      )
        return;
      this._finishLeave();
    },
    onOptionTap(e: WechatMiniprogram.BaseEvent) {
      if (!this.data.visible || !this.data.active || this.data.disabled) return;
      const opt = ((this.data.options || []) as MDropdownOption[])[
        Number(e.currentTarget.dataset.index)
      ];
      if (!opt || opt.disabled) return;
      this.$emit("change", { value: opt.value, option: opt });
      this.getRelationNodes("../dropdown-menu/index")[0]?.close();
    },
    onOverlayTap() {
      if (this.data.closeOnClickOverlay)
        this.getRelationNodes("../dropdown-menu/index")[0]?.close();
    },
    noop() {},
  },
});
