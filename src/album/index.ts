import { SuperComponent } from "../common/super-component";
import { albumLayout } from "../common/utils/album";
const live = new WeakSet<object>();
export type { MAlbumUrlItem } from "../common/utils/album";
SuperComponent({
  externalClasses: ["m-class-item"],
  properties: {
    urls: { type: Array, value: [] },
    column: { type: Number, value: 3 },
    gap: { type: Number, value: 12 },
    radius: { type: Number, value: 16 },
    maxCount: { type: Number, value: 9 },
    autoFourGrid: { type: Boolean, value: true },
    singleMode: { type: String, value: "aspectFill" },
    singleMaxWidth: { type: String, value: "480rpx" },
    singleMaxHeight: { type: String, value: "480rpx" },
    preview: { type: Boolean, value: true },
  },
  data: {
    ...albumLayout([], 3, 9, true),
    singleRatio: "4 / 3",
    resolvedGap: 12,
    resolvedRadius: 16,
  },
  observers: {
    "urls, column, maxCount, autoFourGrid"() {
      this._syncList();
    },
    "gap, radius"() {
      this.setData({
        resolvedGap: Number.isFinite(this.data.gap)
          ? Math.max(0, this.data.gap)
          : 12,
        resolvedRadius: Number.isFinite(this.data.radius)
          ? Math.max(0, this.data.radius)
          : 16,
      });
    },
  },
  lifetimes: {
    attached() {
      live.add(this);
      this._syncList();
    },
    detached() {
      live.delete(this);
    },
  },
  methods: {
    _syncList() {
      const next = albumLayout(
          this.data.urls,
          this.data.column,
          this.data.maxCount,
          this.data.autoFourGrid,
        ),
        old = new Map(
          this.data.displayList.map((item) => [item.key, item.failed]),
        );
      next.displayList.forEach((item) => {
        item.failed = old.get(item.key) || false;
      });
      const same =
        this.data.isSingle &&
        next.isSingle &&
        this.data.displayList[0]?.key === next.displayList[0]?.key;
      this.setData({
        ...next,
        singleRatio: same ? this.data.singleRatio : "4 / 3",
      });
    },
    _item(e: WechatMiniprogram.BaseEvent) {
      if (!live.has(this)) return null;
      const index = Number(e.currentTarget.dataset.index),
        item = this.data.displayList[index];
      return Number.isInteger(index) &&
        index >= 0 &&
        item &&
        (!e.currentTarget.dataset.key ||
          e.currentTarget.dataset.key === item.key)
        ? { index, item }
        : null;
    },
    onItemTap(e: WechatMiniprogram.BaseEvent) {
      const target = this._item(e);
      if (!target) return;
      const { index, item } = target,
        urls = this.data.allUrls.slice();
      this.$emit("click", {
        index,
        item: { url: item.url, thumb: item.thumb, failed: item.failed },
        urls: urls.slice(),
      });
      if (this.data.preview && urls.length)
        wx.previewImage({ current: item.url, urls, fail: () => {} });
    },
    onImageError(e: WechatMiniprogram.BaseEvent) {
      const target = this._item(e);
      if (target && !target.item.failed)
        this.setData({ [`displayList[${target.index}].failed`]: true });
    },
    onImageLoad(
      e: WechatMiniprogram.CustomEvent<{ width: number; height: number }>,
    ) {
      if (!this.data.isSingle || !this._item(e)) return;
      const { width, height } = e.detail;
      if (
        Number.isFinite(width) &&
        Number.isFinite(height) &&
        width > 0 &&
        height > 0
      )
        this.setData({ singleRatio: `${width} / ${height}` });
    },
  },
});
