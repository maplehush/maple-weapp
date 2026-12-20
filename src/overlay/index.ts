import { transitionBehavior } from "../common/behaviors/transition";
import { SuperComponent } from "../common/super-component";
import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
SuperComponent({
  behaviors: [selectorThemeBehavior, transitionBehavior],
  properties: {
    visible: { type: Boolean, value: false },
    zIndex: { type: Number, value: 1000 },
    duration: { type: Number, value: 240 },
    blur: { type: Boolean, value: false },
    backgroundColor: { type: String, value: "" },
    lockScroll: { type: Boolean, value: true },
    usePortal: { type: Boolean, value: true },
  },
  data: { resolvedDuration: 240 },
  observers: {
    duration(value: number) {
      this.setData({
        resolvedDuration: Number.isFinite(value) ? Math.max(0, value) : 240,
        enterDuration: Number.isFinite(value) ? Math.max(0, value) : 240,
        leaveDuration: Number.isFinite(value) ? Math.max(0, value) : 240,
      });
    },
  },
  methods: {
    onTap() {
      if (this.data.visible) this.$emit("click");
    },
    noop() {},
  },
});
