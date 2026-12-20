import { exportWatermarkCanvas } from "./export";
import { SuperComponent } from "../common/super-component";
import {
  watermarkConfig,
  watermarkOpacity,
  prepareWatermark,
  paintWatermarkText,
} from "../common/utils/watermark";
interface RenderState {
  ready: boolean;
  queued: boolean;
  revision: number;
  cleanup?: () => void;
}
const states = new WeakMap<object, RenderState>();
SuperComponent({
  externalClasses: ["m-class"],
  properties: {
    content: { type: null, value: "" },
    image: { type: String, value: "" },
    width: { type: Number, value: 120 },
    height: { type: Number, value: 64 },
    gapX: { type: Number, value: 40 },
    gapY: { type: Number, value: 40 },
    rotate: { type: Number, value: -22 },
    fontSize: { type: Number, value: 14 },
    fontColor: { type: String, value: "rgba(128, 128, 128, 0.2)" },
    opacity: { type: Number, value: 1 },
    zIndex: { type: Number, value: 99 },
    fullPage: { type: Boolean, value: false },
  },
  data: { bgImage: "", bgSize: "160px 104px", resolvedOpacity: 1 },
  observers: {
    "content, image, width, height, gapX, gapY, rotate, fontSize, fontColor"() {
      this._scheduleRender();
    },
    opacity(value: number) {
      this.setData({ resolvedOpacity: watermarkOpacity(value) });
    },
  },
  lifetimes: {
    attached() {
      states.set(this, { ready: false, queued: false, revision: 0 });
      this.setData({ resolvedOpacity: watermarkOpacity(this.data.opacity) });
    },
    ready() {
      const state = states.get(this);
      if (state) {
        state.ready = true;
        this._renderWatermark();
      }
    },
    detached() {
      states.get(this)?.cleanup?.();
      states.delete(this);
    },
  },
  methods: {
    _scheduleRender() {
      const state = states.get(this);
      if (!state?.ready) return;
      // Invalidate a pending image immediately, not only when the queued paint runs.
      state.revision++;
      state.cleanup?.();
      state.cleanup = undefined;
      if (state.queued) return;
      state.queued = true;
      wx.nextTick(() => {
        if (states.get(this) !== state) return;
        state.queued = false;
        this._renderWatermark();
      });
    },
    _renderWatermark() {
      const state = states.get(this);
      if (!state?.ready) return;
      const revision = ++state.revision;
      state.cleanup?.();
      state.cleanup = undefined;
      const alive = () =>
        states.get(this) === state && state.revision === revision;
      const fail = (code: string) => {
        if (!alive()) return;
        state.cleanup?.();
        state.cleanup = undefined;
        this.setData({ bgImage: "" });
        this.$emit("error", { code });
      };
      let ratio = 2;
      try {
        ratio = wx.getWindowInfo().pixelRatio;
      } catch {}
      const cfg = watermarkConfig(this.data, ratio);
      if (!this.data.image && !cfg.lines.length) {
        this.setData({ bgImage: "" });
        return;
      }
      if (typeof wx.createOffscreenCanvas !== "function") {
        fail("unsupported");
        return;
      }
      this.setData({ bgImage: "" });
      try {
        const canvas = wx.createOffscreenCanvas({
          type: "2d",
          width: Math.ceil(cfg.tileW * cfg.dpr),
          height: Math.ceil(cfg.tileH * cfg.dpr),
        });
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          fail("context-unavailable");
          return;
        }
        prepareWatermark(ctx, cfg);
        const commit = () => {
          if (!alive()) return;
          exportWatermarkCanvas(
            canvas,
            (url) => {
              if (!alive()) return;
              if (url.length > 900000) {
                fail("export-too-large");
                return;
              }
              state.cleanup?.();
              state.cleanup = undefined;
              this.setData({
                bgImage: url,
                bgSize: `${cfg.tileW}px ${cfg.tileH}px`,
              });
            },
            () => fail("export-failed"),
          );
        };
        if (this.data.image) {
          const img = canvas.createImage();
          state.cleanup = () => {
            img.onload = () => {};
            img.onerror = () => {};
          };
          img.onload = () => {
            if (!alive()) return;
            try {
              ctx.drawImage(
                img,
                -cfg.width / 2,
                -cfg.height / 2,
                cfg.width,
                cfg.height,
              );
              commit();
            } catch {
              fail("render-failed");
            }
          };
          img.onerror = () => fail("image-load-failed");
          img.src = this.data.image;
        } else {
          paintWatermarkText(ctx, cfg);
          commit();
        }
      } catch {
        fail("render-failed");
      }
    },
  },
});
