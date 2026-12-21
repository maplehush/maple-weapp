import { SuperComponent } from "../common/super-component";
export type MPagingListMode = "viewport" | "embedded" | "page";
export type MPagingListRefresherVariant = "detailed" | "arc" | "dots";
export type MPagingListRefresherStatus =
  "pulling" | "ready" | "loading" | "complete";
export type MPagingListLoadStatus = "idle" | "loading" | "no-more" | "error";
interface ScrollState {
  top: number;
  started: number;
  version: number;
  query: number;
  bannerVersion: number;
  finish?: ReturnType<typeof setTimeout>;
  complete?: ReturnType<typeof setTimeout>;
  banner?: ReturnType<typeof setTimeout>;
  bannerHide?: ReturnType<typeof setTimeout>;
  context?: {
    scrollTo(options: {
      top: number;
      duration: number;
      animated: boolean;
    }): void;
  };
}
const states = new WeakMap<object, ScrollState>();
const positive = (value: number, fallback: number) =>
  Number.isFinite(value) ? Math.max(0, value) : fallback;
const timestamp = () => {
  const date = new Date();
  return `上次更新 ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};
function offsetPx(value: number | string) {
  if (typeof value === "number") return positive(value, 0);
  const match = /^\s*(\d+(?:\.\d+)?)\s*(px|rpx)?\s*$/.exec(value);
  if (!match) return 0;
  return (
    Number(match[1]) *
    (match[2] === "rpx" ? wx.getWindowInfo().windowWidth / 750 : 1)
  );
}
SuperComponent({
  externalClasses: [
    "m-class-header",
    "m-class-body",
    "m-class-footer",
    "m-class-refresher",
  ],
  properties: {
    enableBackToTop: { type: Boolean, value: true },
    mode: { type: String, value: "viewport" as MPagingListMode },
    headerOffset: { type: Number, optionalTypes: [String], value: 0 },
    refreshable: { type: Boolean, value: true },
    refreshing: { type: Boolean, value: false },
    refresherThreshold: { type: Number, value: 64 },
    refresherVariant: {
      type: String,
      value: "detailed" as MPagingListRefresherVariant,
    },
    refresherBackground: { type: String, value: "transparent" },
    refresherCompleteDelay: { type: Number, value: 450 },
    showCompleteIcon: { type: Boolean, value: true },
    showUpdateTime: { type: Boolean, value: true },
    pullingText: { type: String, value: "下拉刷新" },
    readyText: { type: String, value: "松开立即刷新" },
    refreshingText: { type: String, value: "正在刷新..." },
    completeText: { type: String, value: "刷新成功" },
    refreshBanner: { type: String, value: "" },
    // Previous names remain accepted; a non-null legacy value overrides the new name.
    completeDuration: { type: Number, optionalTypes: [null], value: null },
    pullText: { type: String, optionalTypes: [null], value: null },
    releaseText: { type: String, optionalTypes: [null], value: null },
    loadable: { type: Boolean, value: true },
    autoLoad: { type: Boolean, value: true },
    loadStatus: { type: String, value: "idle" as MPagingListLoadStatus },
    lowerThreshold: { type: Number, value: 80 },
    cacheExtent: { type: Number, value: 1 },
    showScrollbar: { type: Boolean, value: false },
    idleText: { type: String, value: "上拉或点击加载更多" },
    loadingText: { type: String, value: "正在加载更多..." },
    noMoreText: { type: String, value: "没有更多内容了" },
    errorText: { type: String, value: "加载失败，点击重试" },
    count: { type: Number, value: 0 },
    minCountToShowNoMore: { type: Number, value: 0 },
    skeleton: { type: Boolean, value: false },
    reloading: { type: Boolean, value: false },
    empty: { type: Boolean, value: false },
    emptyPreset: { type: String, value: "data" },
    emptyTitle: { type: String, value: "" },
    emptyDescription: { type: String, value: "" },
    emptyActionText: { type: String, value: "重新加载" },
    backTop: { type: Boolean, value: false },
    backTopThreshold: { type: Number, value: 260 },
    haptics: { type: Boolean, value: true },
    useCustomRefresher: { type: Boolean, value: false },
    useCustomEmpty: { type: Boolean, value: false },
    useCustomLoadMore: { type: Boolean, value: false },
  },
  data: {
    innerTriggered: false,
    isPulling: false,
    refresherStatus: "pulling" as MPagingListRefresherStatus,
    statusText: "下拉刷新",
    lastUpdateText: "",
    showBackTop: false,
    fallbackScrollTop: 0,
    fallbackAnimated: true,
    resolvedThreshold: 64,
    resolvedHeaderOffset: 0,
    bannerVisible: false,
    bannerActive: false,
    bannerMessage: "",
  },
  lifetimes: {
    attached() {
      states.set(this, {
        top: 0,
        started: 0,
        version: 0,
        query: 0,
        bannerVersion: 0,
      });
      this.setData({ lastUpdateText: timestamp() });
      this._syncMetrics();
      this._setRefresherStatus("pulling");
      if (this.data.refreshing) this._syncRefreshing(true);
      if (this.data.refreshBanner) this._showBanner(this.data.refreshBanner);
    },
    ready() {
      this._cacheScrollContext();
    },
    detached() {
      this._clearTimers();
      states.delete(this);
    },
  },
  observers: {
    refreshing(value: boolean) {
      this._syncRefreshing(value);
    },
    refreshBanner(message: string) {
      this._showBanner(message);
    },
    "headerOffset, refresherThreshold"() {
      this._syncMetrics();
    },
    "pullingText, readyText, refreshingText, completeText, pullText, releaseText"() {
      this._setRefresherStatus(this.data.refresherStatus);
    },
    "mode, refreshable"() {
      if (!states.has(this)) return;
      this._clearRefreshTimers();
      this.setData({ innerTriggered: false, isPulling: false });
      this._setRefresherStatus("pulling");
      wx.nextTick(() => {
        if (states.has(this)) this._cacheScrollContext();
      });
      if (this.data.refreshing) this._syncRefreshing(true);
    },
    "backTop, backTopThreshold"() {
      const state = states.get(this);
      if (state) this._updateBackTop(state.top);
    },
  },
  methods: {
    _syncMetrics() {
      const resolvedThreshold = Math.max(
          1,
          positive(this.data.refresherThreshold, 64),
        ),
        resolvedHeaderOffset = offsetPx(this.data.headerOffset);
      if (
        resolvedThreshold !== this.data.resolvedThreshold ||
        resolvedHeaderOffset !== this.data.resolvedHeaderOffset
      )
        this.setData({ resolvedThreshold, resolvedHeaderOffset });
    },
    _setRefresherStatus(
      status: MPagingListRefresherStatus,
      isPulling?: boolean,
    ) {
      const nextPulling = isPulling ?? this.data.isPulling;
      const statusText =
        status === "ready"
          ? (this.data.releaseText ?? this.data.readyText)
          : status === "loading"
            ? this.data.refreshingText
            : status === "complete"
              ? this.data.completeText
              : (this.data.pullText ?? this.data.pullingText);
      if (
        status !== this.data.refresherStatus ||
        statusText !== this.data.statusText ||
        nextPulling !== this.data.isPulling
      )
        this.setData({
          refresherStatus: status,
          statusText,
          isPulling: nextPulling,
        });
    },
    _clearRefreshTimers() {
      const state = states.get(this);
      if (!state) return;
      state.version++;
      for (const key of ["finish", "complete"] as const) {
        if (state[key] !== undefined) clearTimeout(state[key]);
        state[key] = undefined;
      }
    },
    _clearTimers() {
      this._clearRefreshTimers();
      const state = states.get(this);
      if (!state) return;
      state.bannerVersion++;
      for (const key of ["banner", "bannerHide"] as const) {
        if (state[key] !== undefined) clearTimeout(state[key]);
        state[key] = undefined;
      }
    },
    _cacheScrollContext() {
      const state = states.get(this);
      if (!state) return;
      const query = ++state.query;
      state.context = undefined;
      if (this.data.mode === "page") return;
      this.createSelectorQuery()
        .select("#m-paging-list-view")
        .node()
        .exec((result: Array<{ node?: ScrollState["context"] }>) => {
          if (
            states.get(this) === state &&
            query === state.query &&
            this.data.mode !== "page"
          )
            state.context = result?.[0]?.node;
        });
    },
    _syncRefreshing(next: boolean) {
      const state = states.get(this);
      if (!state) return;
      if (next) {
        if (
          !this.data.innerTriggered ||
          this.data.refresherStatus !== "loading"
        )
          state.started = Date.now();
        this._clearRefreshTimers();
        if (!this.data.innerTriggered)
          this.setData({ innerTriggered: true, isPulling: true });
        this._setRefresherStatus("loading");
        return;
      }
      if (!this.data.innerTriggered) return;
      this._clearRefreshTimers();
      const version = state.version;
      state.finish = setTimeout(
        () => {
          if (
            states.get(this) !== state ||
            version !== state.version ||
            this.data.refreshing
          )
            return;
          state.finish = undefined;
          const stay = positive(
            this.data.completeDuration ?? this.data.refresherCompleteDelay,
            450,
          );
          this.setData({ lastUpdateText: timestamp() });
          this._setRefresherStatus("complete");
          const finish = () => {
            if (
              states.get(this) !== state ||
              version !== state.version ||
              this.data.refreshing
            )
              return;
            state.complete = undefined;
            this.setData({ innerTriggered: false, isPulling: false });
            this._setRefresherStatus("pulling");
            if (this.data.mode === "page")
              wx.stopPullDownRefresh({ fail: () => {} });
          };
          if (stay > 0) state.complete = setTimeout(finish, stay);
          else finish();
        },
        Math.max(0, 240 - (Date.now() - state.started)),
      );
    },
    _showBanner(message: string) {
      const state = states.get(this);
      if (!state) return;
      const version = ++state.bannerVersion;
      for (const key of ["banner", "bannerHide"] as const) {
        if (state[key] !== undefined) clearTimeout(state[key]);
        state[key] = undefined;
      }
      if (!message) {
        this.setData({
          bannerVisible: false,
          bannerActive: false,
          bannerMessage: "",
        });
        return;
      }
      this.setData(
        { bannerVisible: true, bannerActive: false, bannerMessage: message },
        () => {
          wx.nextTick(() => {
            if (states.get(this) === state && state.bannerVersion === version)
              this.setData({ bannerActive: true });
          });
        },
      );
      state.banner = setTimeout(() => {
        if (states.get(this) !== state || state.bannerVersion !== version)
          return;
        state.banner = undefined;
        this.setData({ bannerActive: false });
        state.bannerHide = setTimeout(() => {
          if (states.get(this) === state && state.bannerVersion === version) {
            state.bannerHide = undefined;
            this.setData({ bannerVisible: false });
          }
        }, 260);
      }, 1500);
    },
    onRefresherPulling(e: WechatMiniprogram.CustomEvent<{ dy?: number }>) {
      if (
        !states.has(this) ||
        !this.data.refreshable ||
        this.data.innerTriggered ||
        this.data.refreshing
      )
        return;
      const dy = Number(e.detail.dy) || 0;
      const next = dy >= this.data.resolvedThreshold ? "ready" : "pulling";
      const isPulling = dy > 8;
      if (
        next === this.data.refresherStatus &&
        isPulling === this.data.isPulling
      )
        return;
      if (
        next === "ready" &&
        this.data.refresherStatus !== "ready" &&
        this.data.haptics
      )
        wx.vibrateShort({ type: "light", fail: () => {} });
      this._setRefresherStatus(next, isPulling);
    },
    onRefresherRefresh() {
      const state = states.get(this);
      if (
        !state ||
        !this.data.refreshable ||
        this.data.innerTriggered ||
        this.data.refreshing
      )
        return;
      state.started = Date.now();
      this._clearRefreshTimers();
      this.setData({ innerTriggered: true, isPulling: true });
      this._setRefresherStatus("loading");
      this.$emit("refresh", { source: "pull" });
      wx.nextTick(() => {
        if (
          states.get(this) === state &&
          this.data.innerTriggered &&
          !this.data.refreshing
        )
          this._syncRefreshing(false);
      });
    },
    onRefresherRestore() {
      if (this.data.innerTriggered || this.data.refreshing) return;
      this._setRefresherStatus("pulling", false);
    },
    onRefresherAbort() {
      if (this.data.innerTriggered || this.data.refreshing) return;
      this._setRefresherStatus("pulling", false);
    },
    _canLoad() {
      return (
        this.data.loadable &&
        !this.data.empty &&
        !this.data.skeleton &&
        !this.data.reloading &&
        !this.data.refreshing &&
        !this.data.innerTriggered
      );
    },
    onScrollToLower() {
      if (
        this._canLoad() &&
        this.data.autoLoad &&
        this.data.loadStatus === "idle"
      )
        this.$emit("load", { source: "scroll" });
    },
    onLoadMoreTap() {
      if (!this._canLoad()) return;
      if (this.data.loadStatus === "idle")
        this.$emit("load", { source: "tap" });
      else if (this.data.loadStatus === "error") this.onRetry();
    },
    onRetry() {
      if (this._canLoad() && this.data.loadStatus === "error")
        this.$emit("retry", { source: "load-more" });
    },
    onEmptyAction() {
      this.$emit("empty-action", {});
    },
    _updateBackTop(top: number) {
      const show =
        this.data.backTop && top >= positive(this.data.backTopThreshold, 260);
      if (show !== this.data.showBackTop) this.setData({ showBackTop: show });
    },
    onScroll(e: WechatMiniprogram.ScrollViewScroll) {
      const state = states.get(this);
      if (!state) return;
      state.top = Number(e.detail.scrollTop) || 0;
      this._updateBackTop(state.top);
      this.$emit("scroll", e.detail);
    },
    onHeaderBackTop() {
      this.scrollToTop(true);
    },
    onBackTopClick() {
      this.scrollToTop();
    },
    scrollToTop(animated = true) {
      const state = states.get(this);
      if (!state) return;
      if (this.data.mode === "page") {
        wx.pageScrollTo({
          scrollTop: 0,
          duration: animated ? 280 : 0,
          fail: () => {},
        });
        return;
      }
      if (typeof state.context?.scrollTo === "function") {
        try {
          state.context.scrollTo({
            top: 0,
            duration: animated ? 280 : 0,
            animated,
          });
          return;
        } catch {
          state.context = undefined;
        }
      }
      this.setData({
        fallbackAnimated: animated,
        fallbackScrollTop: this.data.fallbackScrollTop === 0 ? 0.01 : 0,
      });
    },
  },
});
