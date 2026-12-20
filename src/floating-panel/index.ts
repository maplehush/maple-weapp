import { SuperComponent } from "../common/super-component";
import { getNavMetrics } from "../common/utils/system";
import { clampFloat, finite, panelAnchors } from "../common/utils/floating";
interface PanelState {
  measure: number;
  resize: () => void;
}
const states = new WeakMap<object, PanelState>();
SuperComponent({
  externalClasses: ["m-class", "m-class-header", "m-class-content"],
  properties: {
    anchors: { type: Array, value: [100, 360, 600] },
    height: { type: Number, value: 0 },
    contentDraggable: { type: Boolean, value: false },
    showHeader: { type: Boolean, value: true },
    zIndex: { type: Number, value: 100 },
    safeAreaInsetBottom: { type: Boolean, value: true },
  },
  data: {
    sortedAnchors: [100, 360, 600],
    maxHeight: 600,
    currentHeight: 100,
    initTranslateY: 500,
    gesture: {
      anchors: [100, 360, 600],
      height: 100,
      maxHeight: 600,
      headerHeight: 30,
      safeBottom: 0,
      contentDraggable: false,
      revision: 0,
    },
  },
  observers: {
    "anchors, height"(anchors: number[], height: number) {
      this._syncAnchors(anchors, height);
    },
    "contentDraggable, showHeader, safeAreaInsetBottom"() {
      if (states.has(this)) {
        this._syncAnchors(
          this.data.anchors as number[],
          this.data.currentHeight,
        );
        this._measure();
      }
    },
  },
  lifetimes: {
    attached() {
      const state: PanelState = {
        measure: 0,
        resize: () => {
          this._syncAnchors(
            this.data.anchors as number[],
            this.data.currentHeight,
            true,
          );
          this._measure();
        },
      };
      states.set(this, state);
      this._syncAnchors(this.data.anchors as number[], this.data.height);
      wx.onWindowResize?.(state.resize);
    },
    ready() {
      this._measure();
    },
    detached() {
      const state = states.get(this);
      if (state) wx.offWindowResize?.(state.resize);
      states.delete(this);
    },
  },
  methods: {
    _measure() {
      const state = states.get(this);
      if (!state) return;
      const rev = ++state.measure;
      wx.nextTick(() => {
        if (states.get(this) !== state) return;
        this.$rect(".m-floating-panel__header").then((rect) => {
          if (states.get(this) !== state || state.measure !== rev) return;
          const headerHeight = this.data.showHeader
            ? rect?.height || this.data.gesture.headerHeight
            : 0;
          this.setData({
            gesture: {
              ...this.data.gesture,
              headerHeight,
              revision: this.data.gesture.revision + 1,
            },
          });
        });
      });
    },
    _syncAnchors(raw: number[], height: number, refresh = false) {
      const anchors = panelAnchors(raw),
        maxHeight = anchors[anchors.length - 1];
      const currentHeight = clampFloat(
        finite(height, anchors[0]) || anchors[0],
        anchors[0],
        maxHeight,
      );
      const nav = getNavMetrics(refresh);
      this.setData({
        sortedAnchors: anchors,
        maxHeight,
        currentHeight,
        initTranslateY: maxHeight - currentHeight,
        gesture: {
          anchors,
          height: currentHeight,
          maxHeight,
          headerHeight: this.data.showHeader
            ? this.data.gesture.headerHeight || (nav.windowWidth * 60) / 750
            : 0,
          safeBottom: this.data.safeAreaInsetBottom ? nav.safeAreaBottom : 0,
          contentDraggable: this.data.contentDraggable,
          revision: this.data.gesture.revision + 1,
        },
      });
    },
    _commitHeight(height: number) {
      if (!states.has(this) || !Number.isFinite(height)) return;
      const next = clampFloat(
        height,
        this.data.sortedAnchors[0],
        this.data.maxHeight,
      );
      const changed = next !== this.data.currentHeight;
      this.setData({
        currentHeight: next,
        initTranslateY: this.data.maxHeight - next,
        gesture: {
          ...this.data.gesture,
          height: next,
          revision: this.data.gesture.revision + 1,
        },
      });
      if (changed) this.$emit("height-change", { height: next });
    },
    onAnchorSettled(e: { height: number; revision: number }) {
      if (e.revision !== this.data.gesture.revision) return;
      this._commitHeight(e.height);
    },
    /** Height is clamped to the range; exact intermediate heights are supported. */
    setHeight(height: number) {
      this._commitHeight(height);
    },
  },
});
