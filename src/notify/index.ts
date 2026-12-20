import { transitionBehavior } from "../common/behaviors/transition";
import { SuperComponent } from "../common/super-component";
import { getNavMetrics } from "../common/utils/system";
import {
  getPortalTheme,
  subscribePortalTheme,
} from "../common/utils/theme-context";
import type { MNotifyOptions, MNotifyType } from "./notify";

const ICON_MAP: Record<MNotifyType, string> = {
  primary: "info",
  success: "circle-check",
  warning: "circle-alert",
  danger: "circle-x",
};

interface NotifyState {
  timer?: ReturnType<typeof setTimeout>;
  unsubscribe?: () => void;
  revision: number;
  syncing?: boolean;
}
const states = new WeakMap<object, NotifyState>();
SuperComponent({
  behaviors: [transitionBehavior],
  externalClasses: ["m-class"],

  properties: {
    visible: { type: Boolean, value: false },
    message: { type: String, value: "" },
    type: { type: String, value: "primary" },
    duration: { type: Number, value: 2500 },
    /** 自定义距顶部偏移（px，默认自动避让导航栏总高度） */
    top: { type: Number, value: -1 },
    closable: { type: Boolean, value: false },
  },

  data: {
    realVisible: false,
    innerMessage: "",
    innerType: "primary" as MNotifyType,
    innerClosable: false,
    iconName: "info",
    topOffset: 0,
    portalTheme: "light",
    portalVarsStyle: "",
  },

  observers: {
    visible(val: boolean) {
      if (states.get(this)?.syncing) return;
      if (!states.has(this)) return;
      if (val) {
        this.show({
          message: this.data.message,
          type: (this.data.type as MNotifyType) || "primary",
          duration: this.data.duration,
          top: this.data.top,
          closable: this.data.closable,
        });
      } else {
        this.hide();
      }
    },
  },

  lifetimes: {
    attached() {
      const state: NotifyState = { revision: 0 };
      states.set(this, state);
      const snap = getPortalTheme();
      this.setData({
        portalTheme: snap.theme,
        portalVarsStyle: snap.varsStyle,
        topOffset:
          this.data.top >= 0 ? this.data.top : getNavMetrics().totalHeight,
      });
      state.unsubscribe = subscribePortalTheme((next) => {
        if (states.get(this) !== state) return;
        this.setData({
          portalTheme: next.theme,
          portalVarsStyle: next.varsStyle,
        });
      });
      if (this.data.visible)
        this.show({
          message: this.data.message,
          type: this.data.type as MNotifyType,
          duration: this.data.duration,
          top: this.data.top,
          closable: this.data.closable,
        });
    },
    detached() {
      this._clearTimers();
      states.get(this)?.unsubscribe?.();
      states.delete(this);
    },
  },

  methods: {
    _clearTimers() {
      const state = states.get(this);
      if (!state) return;
      state.revision++;
      if (state.timer !== undefined) clearTimeout(state.timer);
      state.timer = undefined;
    },

    show(options: MNotifyOptions) {
      const state = states.get(this);
      if (!state) return;
      this._clearTimers();
      const revision = state.revision;
      const type = Object.prototype.hasOwnProperty.call(
        ICON_MAP,
        options.type || "",
      )
        ? options.type!
        : "primary";
      const duration = options.duration ?? 2500;
      const topOffset =
        typeof options.top === "number" && options.top >= 0
          ? options.top
          : this.data.top >= 0
            ? this.data.top
            : getNavMetrics().totalHeight;

      state.syncing = true;
      this.setData({
        visible: true,
        innerMessage: options.message,
        innerType: type,
        innerClosable: Boolean(options.closable),
        iconName: ICON_MAP[type] || "info",
        topOffset,
      });
      state.syncing = false;
      this._enter();

      if (Number.isFinite(duration) && duration > 0) {
        state.timer = setTimeout(() => {
          if (states.get(this) === state && state.revision === revision)
            this.hide();
        }, duration);
      }
    },

    hide() {
      const state = states.get(this);
      if (!state) return;
      this._clearTimers();
      if (!this.data.realVisible) return;
      state.syncing = true;
      this.setData({ visible: false });
      state.syncing = false;
      this._leave();
    },

    _onTransitionLeft() {
      this.$emit("close");
    },

    onTap() {
      this.$emit("click");
    },
  },
});
