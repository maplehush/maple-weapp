import { SuperComponent } from "../common/super-component";
import { getNavMetrics } from "../common/utils/system";
import {
  getPortalTheme,
  subscribePortalTheme,
} from "../common/utils/theme-context";
import type {
  MToastDirection,
  MToastOptions,
  MToastPosition,
  MToastSurface,
  MToastTheme,
} from "./toast";

const ICON_MAP: Record<MToastTheme, string> = {
  info: "info",
  success: "circle-check",
  warning: "circle-alert",
  error: "circle-x",
  loading: "loader-circle",
};
interface ToastState {
  timer?: ReturnType<typeof setTimeout>;
  unsubscribe?: () => void;
  surface: MToastSurface;
}
const states = new WeakMap<object, ToastState>();

SuperComponent({
  externalClasses: ["m-class-content", "m-class-icon"],
  properties: { zIndex: { type: Number, value: 1200 } },
  data: {
    visible: false,
    realVisible: false,
    title: "",
    description: "",
    theme: "info" as MToastTheme,
    iconName: "info",
    position: "top" as MToastPosition,
    resolvedSurface: "light" as "dark" | "light",
    resolvedDirection: "row" as "row" | "column",
    transitionName: "fade-down",
    forbidClick: false,
    inlineStyle: "",
    topOffset: 100,
    portalTheme: "light",
    portalVarsStyle: "",
  },
  lifetimes: {
    attached() {
      const snap = getPortalTheme();
      const state: ToastState = { surface: "auto" };
      states.set(this, state);
      this.setData({
        topOffset: getNavMetrics().totalHeight + 12,
        portalTheme: snap.theme,
        portalVarsStyle: snap.varsStyle,
      });
      state.unsubscribe = subscribePortalTheme((next) => {
        if (states.get(this) !== state) return;
        const surface =
          state.surface === "auto"
            ? this.data.position === "center" || next.theme === "dark"
              ? "dark"
              : "light"
            : state.surface;
        this.setData({
          portalTheme: next.theme,
          portalVarsStyle: next.varsStyle,
          resolvedSurface: surface,
        });
      });
    },
    detached() {
      this.clearTimer();
      states.get(this)?.unsubscribe?.();
      states.delete(this);
    },
  },
  methods: {
    clearTimer() {
      const state = states.get(this);
      if (state) {
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.timer = undefined;
      }
    },
    show(options: MToastOptions) {
      const state = states.get(this);
      if (!state) return;
      this.clearTimer();
      const theme = options.theme ?? options.type ?? "info";
      const position = options.position === "center" ? "center" : "top";
      const surface = options.surface ?? "auto";
      const direction: MToastDirection = options.direction ?? "auto";
      const iconName = options.icon ?? ICON_MAP[theme] ?? "info";
      state.surface = surface;
      const resolvedSurface =
        surface === "auto"
          ? position === "center" || this.data.portalTheme === "dark"
            ? "dark"
            : "light"
          : surface;
      const resolvedDirection =
        direction === "auto"
          ? position === "center" && iconName
            ? "column"
            : "row"
          : direction;
      this.setData({
        realVisible: true,
        visible: true,
        title: options.title ?? options.message ?? "",
        description: options.description ?? "",
        theme,
        iconName,
        position,
        resolvedSurface,
        resolvedDirection,
        transitionName: position === "center" ? "zoom" : "fade-down",
        forbidClick: Boolean(options.forbidClick),
        inlineStyle: options.customStyle ?? "",
      });
      const duration = options.duration ?? 2200;
      if (Number.isFinite(duration) && duration > 0)
        state.timer = setTimeout(() => {
          if (states.get(this) === state) this.hide();
        }, duration);
    },
    hide() {
      if (!states.has(this)) return;
      this.clearTimer();
      this.setData({ visible: false });
      // A show/hide in the same render can finish before the child attaches.
      const state = states.get(this)!;
      state.timer = setTimeout(() => {
        if (states.get(this) === state && !this.data.visible)
          this.onAfterLeave();
      }, 340);
    },
    onAfterLeave() {
      if (states.has(this) && !this.data.visible) {
        this.clearTimer();
        this.setData({ realVisible: false });
      }
    },
    noop() {},
  },
});
