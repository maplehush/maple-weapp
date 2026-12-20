import { SuperComponent } from "../common/super-component";
import type { RectResult } from "../common/utils/rect";
interface State {
  rect?: RectResult;
  scroll: number;
  positions: Array<{ index: string; top: number }>;
  timer?: ReturnType<typeof setTimeout>;
  last: string;
  version: number;
  selecting: boolean;
  measureVersion?: number;
}
export interface MIndexListGroup {
  index: string;
  title?: string;
  items: { label: string; desc?: string; value?: string | number }[];
}
export function registerIndexList() {
  const states = new WeakMap<object, State>();
  return SuperComponent({
    externalClasses: ["m-class", "m-class-sticky", "m-class-sidebar"],
    relations: {
      "../indexes-anchor/index": {
        type: "descendant",
        linked() {
          this.refreshAnchors();
        },
        unlinked() {
          this.refreshAnchors();
        },
      },
    },
    properties: {
      groups: { type: Array, value: [] as MIndexListGroup[] },
      sticky: { type: Boolean, value: true },
      indexList: { type: Array, value: [] as string[] },
      height: { type: String, value: "100vh" },
      vibrate: { type: Boolean, value: true },
    },
    data: {
      activeAnchor: "",
      activeTitle: "",
      scrollIntoView: "",
      scrollTop: 0,
      showTip: false,
      tailHeight: 0,
      renderIndexes: [] as string[],
      renderGroups: [] as {
        id: number;
        index: string;
        title: string;
        items: {
          id: number;
          label: string;
          desc?: string;
          value?: string | number;
        }[];
      }[],
    },
    observers: {
      height() {
        this.refreshAnchors();
        this._measureBar();
      },
      "groups, indexList"() {
        this._syncGroups();
      },
    },
    lifetimes: {
      attached() {
        states.set(this, {
          scroll: 0,
          positions: [],
          last: "",
          version: 0,
          selecting: false,
        });
        this._syncGroups();
      },
      ready() {
        this.refreshAnchors();
        this._measureBar();
      },
      detached() {
        const state = states.get(this);
        if (state?.timer !== undefined) clearTimeout(state.timer);
        states.delete(this);
      },
    },
    pageLifetimes: {
      resize() {
        this.refreshAnchors();
        this._measureBar();
      },
    },
    methods: {
      _syncGroups() {
        const raw = Array.isArray(this.data.groups) ? this.data.groups : [];
        const seen = new Set<string>();
        const renderGroups = raw
          .filter((group) => {
            if (
              !group ||
              typeof group.index !== "string" ||
              !group.index ||
              seen.has(group.index)
            )
              return false;
            seen.add(group.index);
            return true;
          })
          .map((group, id) => ({
            id,
            index: group.index,
            title: group.title || group.index,
            items: (Array.isArray(group.items) ? group.items : [])
              .filter((item) => item && typeof item.label === "string")
              .map((item, id) => ({ ...item, id })),
          }));
        const renderIndexes = renderGroups.length
          ? renderGroups.map((group) => group.index)
          : [
              ...new Set(
                (Array.isArray(this.data.indexList)
                  ? this.data.indexList
                  : []
                ).filter((index) => typeof index === "string" && index),
              ),
            ];
        const state = states.get(this);
        if (state) {
          state.positions = [];
          state.last = "";
          state.selecting = false;
          state.version++;
        }
        const activeAnchor = renderIndexes.includes(this.data.activeAnchor)
          ? this.data.activeAnchor
          : renderIndexes[0] || "";
        this.setData({
          renderGroups,
          renderIndexes,
          activeAnchor,
          activeTitle:
            renderGroups.find((group) => group.index === activeAnchor)?.title ||
            activeAnchor,
          showTip: false,
        });
        this.refreshAnchors();
        this._measureBar();
      },
      _activate(index: string, notify = false) {
        if (index === this.data.activeAnchor) return;
        this.setData({
          activeAnchor: index,
          activeTitle:
            this.data.renderGroups.find((group) => group.index === index)
              ?.title || index,
        });
        if (notify) this.$emit("change", { index });
      },
      onItemTap(e: WechatMiniprogram.BaseEvent) {
        const group =
            this.data.renderGroups[Number(e.currentTarget.dataset.group)],
          item = group?.items[Number(e.currentTarget.dataset.item)];
        if (!group || !item) return;
        const { id, ...original } = item;
        this.$emit("item-click", { group: group.index, item: original });
      },
      refreshAnchors() {
        const state = states.get(this);
        if (!state) return;
        const version = ++state.version;
        wx.nextTick(() => {
          if (states.get(this) !== state || version !== state.version) return;
          const children = this.getRelationNodes("../indexes-anchor/index");
          const scroll = state.scroll;
          const measured = this.data.renderGroups.length
            ? this.$allRect(".m-index-list__group")
            : Promise.all(
                children.map((child) => child.$rect(".m-indexes-anchor-group")),
              );
          void Promise.all([this.$rect(".m-index-list__scroll"), measured])
            .then(([container, rects]) => {
              if (
                states.get(this) !== state ||
                version !== state.version ||
                !container
              )
                return;
              if (state.scroll !== scroll) {
                this.refreshAnchors();
                return;
              }
              state.positions = rects.flatMap((rect, i) =>
                rect
                  ? [
                      {
                        index: this.data.renderGroups.length
                          ? this.data.renderGroups[i]?.index
                          : String(
                              (children[i].data as { index: string }).index,
                            ),
                        top: Math.max(0, rect.top - container.top + scroll),
                      },
                    ]
                  : [],
              );
              const last = rects[rects.length - 1];
              this.setData({
                tailHeight:
                  last && Number.isFinite(last.height)
                    ? Math.max(0, container.height - last.height)
                    : 0,
              });
            })
            .catch(() => {});
        });
      },
      _measureBar() {
        const state = states.get(this);
        if (!state) return;
        void this.$rect(".m-index-list__sidebar")
          .then((rect) => {
            if (rect && states.get(this) === state) state.rect = rect;
          })
          .catch(() => {});
      },
      _selectByIndex(idx: number) {
        const state = states.get(this);
        const list = this.data.renderIndexes;
        if (!state || !Number.isFinite(idx) || !list.length) return;
        const anchor =
          list[Math.max(0, Math.min(list.length - 1, Math.floor(idx)))];
        if (!anchor || anchor === state.last) return;
        state.last = anchor;
        state.selecting = true;
        if (this.data.vibrate && typeof wx.vibrateShort === "function")
          wx.vibrateShort({ type: "light", fail: () => {} });
        const position = state.positions.find((item) => item.index === anchor);
        this.setData({
          activeAnchor: anchor,
          activeTitle:
            this.data.renderGroups.find((group) => group.index === anchor)
              ?.title || anchor,
          scrollIntoView: this.data.renderGroups.length
            ? `m-index-group-${list.indexOf(anchor)}`
            : `m-anchor-${anchor}`,
          showTip: true,
          ...(position
            ? {
                scrollTop:
                  position.top === this.data.scrollTop
                    ? position.top + 0.01
                    : position.top,
              }
            : {}),
        });
        this.$emit("select", { index: anchor });
      },
      onScroll(e: WechatMiniprogram.ScrollViewScroll) {
        const state = states.get(this);
        if (!state) return;
        state.scroll = e.detail.scrollTop;
        if (state.selecting) return;
        const current = state.positions
          .filter((item) => item.top <= state.scroll + 1)
          .slice(-1)[0];
        if (current) this._activate(current.index, true);
      },
      onSidebarTouchStart(e: WechatMiniprogram.TouchEvent) {
        const state = states.get(this);
        if (!state) return;
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.last = "";
        this._measureBar();
        this._selectByIndex(Number(e.currentTarget.dataset.index));
      },
      onSidebarTouchMove(e: WechatMiniprogram.TouchEvent) {
        const state = states.get(this);
        const y = e.touches[0]?.clientY;
        if (!state?.rect?.height || y === undefined) return;
        this._selectByIndex(
          Math.floor(
            ((y - state.rect.top) / state.rect.height) *
              this.data.renderIndexes.length,
          ),
        );
      },
      onSidebarTouchEnd() {
        const state = states.get(this);
        if (!state) return;
        state.last = "";
        state.selecting = false;
        if (state.timer !== undefined) clearTimeout(state.timer);
        state.timer = setTimeout(() => {
          if (states.get(this) === state) this.setData({ showTip: false });
        }, 420);
      },
    },
  });
}
