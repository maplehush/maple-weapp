import { getPortalTheme, subscribePortalTheme } from "../utils/theme-context";
import { buildThemeVarsStyle } from "../utils/validator";
const subscriptions = new WeakMap<object, () => void>();
export const selectorThemeBehavior = Behavior({
  properties: {
    theme: { type: String, value: "" },
    colorScheme: { type: String, value: "" },
    themeVars: { type: null, value: null },
  },
  data: { portalTheme: "light", portalVars: "" },
  observers: {
    "theme, themeVars, colorScheme"() {
      this.syncSelectorTheme();
    },
  },
  lifetimes: {
    attached() {
      this.syncSelectorTheme();
      subscriptions.set(
        this,
        subscribePortalTheme(() => this.syncSelectorTheme()),
      );
    },
    detached() {
      subscriptions.get(this)?.();
      subscriptions.delete(this);
    },
  },
  methods: {
    syncSelectorTheme() {
      const snapshot = getPortalTheme();
      this.setData({
        portalTheme: ["light", "dark"].includes(this.data.colorScheme)
          ? this.data.colorScheme
          : ["light", "dark"].includes(this.data.theme)
            ? this.data.theme
            : snapshot.theme,
        portalVars:
          this.data.themeVars == null
            ? snapshot.varsStyle
            : typeof this.data.themeVars === "string"
              ? this.data.themeVars
              : buildThemeVarsStyle(this.data.themeVars),
      });
    },
  },
});
