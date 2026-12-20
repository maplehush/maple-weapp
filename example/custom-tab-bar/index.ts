import { getInitialThemeData, subscribeThemeChange } from "../utils/theme";
const ROUTES = ["/pages/index/index", "/pages/mine/index"];
const states = new WeakMap<
  object,
  { unsubscribe?: () => void; pending: boolean }
>();
function activeRoute(): string {
  const pages = getCurrentPages(),
    route = pages[pages.length - 1]?.route;
  const index = ROUTES.indexOf("/" + route);
  return index >= 0 ? String(index) : "0";
}
Component({
  data: { active: "0", ...getInitialThemeData() },
  lifetimes: {
    attached() {
      const state = {
        pending: false,
        unsubscribe: undefined as (() => void) | undefined,
      };
      states.set(this, state);
      state.unsubscribe = subscribeThemeChange((next) => {
        if (states.get(this) !== state) return;
        if (
          next.theme !== this.data.theme ||
          next.primaryKey !== this.data.primaryKey
        )
          this.setData(next);
      });
      this.syncActive();
    },
    ready() {
      this.syncActive();
    },
    detached() {
      states.get(this)?.unsubscribe?.();
      states.delete(this);
    },
  },
  pageLifetimes: {
    show() {
      this.syncActive();
    },
  },
  methods: {
    onReclick() {
      const state = states.get(this);
      if (!state || state.pending) return;
      const pages = getCurrentPages();
      const current = pages[pages.length - 1] as
        | (WechatMiniprogram.Page.TrivialInstance & {
            onTabReclick?: () => void;
          })
        | undefined;
      // Ignore a stale optimistic selection while another route is becoming visible.
      if (!current || activeRoute() !== this.data.active) return;
      if (typeof current.onTabReclick === "function") current.onTabReclick();
      else wx.pageScrollTo({ scrollTop: 0, duration: 280, fail: () => {} });
    },
    syncActive() {
      const active = activeRoute();
      if (active !== this.data.active) this.setData({ active });
    },
    onChange(e: WechatMiniprogram.CustomEvent<{ value: string | number }>) {
      const state = states.get(this),
        active = String(e.detail.value);
      if (
        !state ||
        state.pending ||
        !["0", "1"].includes(active) ||
        active === activeRoute()
      )
        return;
      const previous = activeRoute();
      state.pending = true;
      this.setData({ active });
      const rollback = () => {
        if (states.get(this) === state) this.setData({ active: previous });
      };
      const finish = () => {
        if (states.get(this) === state) state.pending = false;
      };
      try {
        wx.switchTab({
          url: ROUTES[Number(active)],
          success: () => {
            if (states.get(this) === state) this.syncActive();
          },
          fail: rollback,
          complete: finish,
        });
      } catch {
        rollback();
        finish();
      }
    },
  },
});
