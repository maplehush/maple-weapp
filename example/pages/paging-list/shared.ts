import { createListController, type MListController } from "maple-weapp";
import {
  getPreviewTheme,
  getThemeVars,
  syncNativeChrome,
} from "../../utils/theme";
interface Item {
  id: string;
  title: string;
}
const initialFeed = (id: number) => ({
  id,
  pages: [] as Item[][],
  skeleton: false,
  empty: false,
  emptyPreset: "empty",
  refreshing: false,
  reloading: false,
  loadStatus: "idle",
  totalCount: 0,
});
const controllers = new WeakMap<object, MListController<Item>[]>();
export function registerPagingListPage(
  scene: "viewport" | "embedded" | "states" | "header-offset",
) {
  Page({
    data: {
      scene,
      theme: "light" as "light" | "dark",
      themeVars: {} as Record<string, string>,
      title:
        scene === "viewport"
          ? "全屏三段式"
          : scene === "embedded"
            ? "多 Tab 独立滚动"
            : scene === "states"
              ? "七态演练"
              : "毛玻璃透底顶栏",
      feeds: [initialFeed(0), initialFeed(1)],
      activeTab: 0,
      preset: "normal",
      revision: 0,
      variants: ["detailed", "arc", "dots"],
      variant: "detailed",
      enableLoadMore: true,
      enableRefresh: true,
      showCompleteIcon: true,
      showUpdateTime: true,
      completeDuration: 450,
      banner: "",
      headerHeight: 88,
      presets: [
        { value: "normal", label: "正常分页" },
        { value: "skeleton", label: "首屏骨架" },
        { value: "empty", label: "空列表" },
        { value: "first-error", label: "首屏错误" },
        { value: "more-error", label: "触底错误" },
        { value: "no-more", label: "没有更多" },
        { value: "reload", label: "重载旧内容" },
      ],
    },
    onLoad() {
      const list = [0, 1].map((tab) => {
        const failures = new Set<string>();
        return createListController<Item>({
          pageSize: 12,
          fetcher: async ({ page, pageSize }) => {
            const preset = this.data.preset,
              key = this.data.revision + ":" + preset + ":" + page;
            await new Promise((resolve) =>
              setTimeout(resolve, preset === "skeleton" ? 1800 : 500),
            );
            if (
              ((preset === "first-error" && page === 1) ||
                (preset === "more-error" && page === 2)) &&
              !failures.has(key)
            ) {
              failures.add(key);
              throw new Error("演示错误");
            }
            if (preset === "empty") return { items: [], hasMore: false };
            const total = preset === "no-more" ? 8 : 42;
            const items = Array.from(
              {
                length: Math.max(
                  0,
                  Math.min(pageSize, total - (page - 1) * pageSize),
                ),
              },
              (_, i) => ({
                id: tab + "-" + ((page - 1) * pageSize + i + 1),
                title: `${tab ? "收藏" : "推荐"} · 列表条目 ${(page - 1) * pageSize + i + 1}`,
              }),
            );
            return { items, total };
          },
          onPatch: (patch) => {
            const scoped: Record<string, unknown> = {};
            for (const [key, value] of Object.entries(patch))
              scoped[`feeds[${tab}].${key}`] = value;
            this.setData(scoped);
          },
        });
      });
      controllers.set(this, list);
      void list[0].init();
      if (scene === "embedded") void list[1].init();
    },
    onShow() {
      const { mode, primaryKey } = getPreviewTheme();
      syncNativeChrome(mode);
      this.setData({ theme: mode, themeVars: getThemeVars(primaryKey) });
    },
    onUnload() {
      controllers.get(this)?.forEach((c) => c.dispose());
      controllers.delete(this);
    },
    onNavBackTop() {
      const selector =
        scene === "embedded"
          ? `#embedded-list-${this.data.activeTab}`
          : "#main-list";
      const list = this.selectComponent(selector) as
        | (WechatMiniprogram.Component.TrivialInstance & {
            scrollToTop?: (animated: boolean) => void;
          })
        | null;
      list?.scrollToTop?.(true);
    },
    onNavHeight(e: WechatMiniprogram.CustomEvent<{ height: number }>) {
      this.setData({ headerHeight: e.detail.height });
    },
    onTab(e: WechatMiniprogram.BaseEvent) {
      this.setData({ activeTab: Number(e.currentTarget.dataset.index) });
    },
    onRefresh(e: WechatMiniprogram.BaseEvent) {
      const index = Number(e.currentTarget.dataset.index) || 0;
      void controllers
        .get(this)
        ?.[index].refresh()
        .then(() => {
          if (controllers.has(this)) {
            this.setData({ banner: "" });
            wx.nextTick(() => {
              if (controllers.has(this)) this.setData({ banner: "列表已更新" });
            });
          }
        });
    },
    onEnableLoadMore(e: WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({enableLoadMore: e.detail.value}); },
    onEnableRefresh(e: WechatMiniprogram.CustomEvent<{value:boolean}>) { this.setData({enableRefresh: e.detail.value}); },
    onMore(e: WechatMiniprogram.BaseEvent) {
      if (!this.data.enableLoadMore) return;
      void controllers
        .get(this)
        ?.[Number(e.currentTarget.dataset.index) || 0].loadMore();
    },
    onRetry(e: WechatMiniprogram.BaseEvent) {
      void controllers
        .get(this)
        ?.[Number(e.currentTarget.dataset.index) || 0].retry();
    },
    onPreset(e: WechatMiniprogram.BaseEvent) {
      const preset = e.currentTarget.dataset.value;
      this.setData({ preset, revision: this.data.revision + 1 });
      const c = controllers.get(this)?.[0];
      if (preset === "reload") void c?.reload();
      else {
        c?.reset();
        void c?.init().then(() => {
          if (preset === "more-error") void c?.loadMore();
        });
      }
    },
    onCycleVariant() {
      const i = this.data.variants.indexOf(this.data.variant);
      this.setData({
        variant: this.data.variants[(i + 1) % this.data.variants.length],
      });
    },
    onVariant(e: WechatMiniprogram.PickerChange) {
      this.setData({ variant: this.data.variants[Number(e.detail.value)] });
    },
    onCompleteIcon(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
      this.setData({ showCompleteIcon: e.detail.value });
    },
    onUpdateTime(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
      this.setData({ showUpdateTime: e.detail.value });
    },
    onCompleteDuration() {
      this.setData({ completeDuration: this.data.completeDuration ? 0 : 450 });
    },
    onManualRefresh() {
      void controllers.get(this)?.[this.data.activeTab].refresh();
    },
  });
}
