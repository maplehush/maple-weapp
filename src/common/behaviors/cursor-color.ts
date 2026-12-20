import { getPortalTheme, subscribePortalTheme } from "../utils/theme-context";

const subscriptions = new WeakMap<object, () => void>();

export const cursorColorBehavior = Behavior({
  properties: {
    customStyle: { type: String, value: "" },
    cursorColor: { type: String, value: "" },
  },
  data: { resolvedCursorColor: "#1D2129", caretToken: "" },
  observers: {
    "cursorColor, customStyle"() {
      this.syncCursorColor();
    },
  },
  lifetimes: {
    attached() {
      this.syncCursorColor();
      subscriptions.get(this)?.();
      subscriptions.set(
        this,
        subscribePortalTheme(() => this.syncCursorColor()),
      );
    },
    detached() {
      subscriptions.get(this)?.();
      subscriptions.delete(this);
    },
  },
  methods: {
    syncCursorColor() {
      const snapshot = getPortalTheme();
      const values = new Map<string, string>();
      for (const style of [snapshot.varsStyle, this.data.customStyle || ""]) {
        for (const entry of String(style).split(";")) {
          const colon = entry.indexOf(":");
          if (colon > 0)
            values.set(
              entry.slice(0, colon).trim(),
              entry.slice(colon + 1).trim(),
            );
        }
      }
      const resolve = (token: string, seen = new Set<string>()): string => {
        if (seen.has(token)) return "";
        seen.add(token);
        const value = values.get(token) || "";
        const variable = /^var\(\s*(--[\w-]+)\s*(?:,\s*(.+))?\)$/.exec(value);
        return variable
          ? resolve(variable[1], seen) || variable[2] || ""
          : value;
      };
      const color =
        this.data.cursorColor ||
        resolve(this.data.caretToken || "") ||
        resolve("--m-text-primary") ||
        (getPortalTheme().theme === "dark" ? "#F2F3F5" : "#1D2129");
      if (color !== this.data.resolvedCursorColor)
        this.setData({ resolvedCursorColor: color });
    },
  },
});
