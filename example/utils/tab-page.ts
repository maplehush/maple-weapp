import {
  getInitialThemeData,
  subscribeThemeChange,
  syncNativeChrome,
} from "./theme";
type Page = WechatMiniprogram.Page.TrivialInstance;
const subscriptions = new WeakMap<object, () => void>();
export function attachTabTheme(page: Page) {
  subscriptions.get(page)?.();
  subscriptions.set(
    page,
    subscribeThemeChange((next) => {
      if (
        next.theme !== page.data.theme ||
        next.primaryKey !== page.data.primaryKey
      )
        page.setData(next);
    }),
  );
}
export function detachTabTheme(page: Page) {
  subscriptions.get(page)?.();
  subscriptions.delete(page);
}
export function showNativeTab(page: Page, index: number) {
  const tab = typeof page.getTabBar === "function" ? page.getTabBar() : null;
  if (tab && (tab.data as { active?: string }).active !== String(index))
    tab.setData({ active: String(index) });
  syncNativeChrome(getInitialThemeData().theme);
}
