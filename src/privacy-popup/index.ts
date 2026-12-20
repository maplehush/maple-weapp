import { SuperComponent } from "../common/super-component";
import {
  getPortalTheme,
  subscribePortalTheme,
} from "../common/utils/theme-context";

type PrivacyResolveFn = (params: {
  buttonId?: string;
  event: "agree" | "disagree";
}) => void;

const active = new WeakSet<object>();
const subscriptions = new WeakMap<object, () => void>();
const pending = new WeakMap<object, PrivacyResolveFn>();
const listeners = new WeakMap<object, (resolve: PrivacyResolveFn) => void>();

interface WxPrivacyApi {
  offNeedPrivacyAuthorization?: (
    cb: (resolve: PrivacyResolveFn) => void,
  ) => void;
  onNeedPrivacyAuthorization?: (
    cb: (resolve: PrivacyResolveFn) => void,
  ) => void;
  openPrivacyContract?: (opts?: { fail?: () => void }) => void;
}

SuperComponent({
  externalClasses: [
    "m-class-overlay",
    "m-class-header",
    "m-class-body",
    "m-class-footer",
  ],
  properties: {
    overlayBlur: { type: Boolean, value: false },
    /** 支持外部受控展示（如展台演示） */
    visible: {
      type: Boolean,
      value: false,
    },
    title: {
      type: String,
      value: "用户隐私保护提示",
    },
    desc: {
      type: String,
      value: "在你使用当前功能前，请仔细阅读并同意",
    },
    protocolName: {
      type: String,
      value: "《小程序隐私保护指引》",
    },
    subDesc: {
      type: String,
      value: "如你同意该指引，请点击“同意并继续”开始使用。",
    },
    confirmText: {
      type: String,
      value: "同意并继续",
    },
    cancelText: {
      type: String,
      value: "暂不同意",
    },
    theme: {
      type: String,
      value: "",
    },
    themeVars: {
      type: Object,
      optionalTypes: [String],
      value: {},
    },
  },

  data: {
    innerVisible: false,
    portalTheme: "light",
    portalVarsStyle: "",
  },

  observers: {
    visible(val: boolean) {
      this.setData({ innerVisible: val });
    },
  },

  lifetimes: {
    attached() {
      active.add(this);
      const sync = () => {
        const snap = getPortalTheme();
        this.setData({
          portalTheme: snap.theme,
          portalVarsStyle: snap.varsStyle,
        });
      };
      sync();
      subscriptions.set(this, subscribePortalTheme(sync));
      const api = wx as unknown as WxPrivacyApi;
      if (typeof api.onNeedPrivacyAuthorization === "function") {
        const listener = (resolve: PrivacyResolveFn) => {
          if (typeof resolve !== "function") return;
          if (!active.has(this)) {
            resolve({ event: "disagree" });
            return;
          }
          pending.get(this)?.({ event: "disagree" });
          pending.set(this, resolve);
          this.setData({ innerVisible: true });
        };
        listeners.set(this, listener);
        api.onNeedPrivacyAuthorization(listener);
      }
    },
    detached() {
      active.delete(this);
      subscriptions.get(this)?.();
      subscriptions.delete(this);
      const listener = listeners.get(this);
      if (listener)
        (wx as unknown as WxPrivacyApi).offNeedPrivacyAuthorization?.(listener);
      listeners.delete(this);
      pending.get(this)?.({ event: "disagree" });
      pending.delete(this);
    },
  },

  methods: {
    onOpenContract() {
      const api = wx as unknown as WxPrivacyApi;
      if (typeof api.openPrivacyContract === "function") {
        api.openPrivacyContract({ fail: () => {} });
      }
      this.triggerEvent("open-contract");
    },

    onDisagree() {
      if (!this.data.innerVisible) return;
      this.setData({ innerVisible: false });
      pending.get(this)?.({ event: "disagree" });
      pending.delete(this);
      this.triggerEvent("disagree");
      this.triggerEvent("close");
    },

    onAgree() {
      if (!this.data.innerVisible) return;
      this.setData({ innerVisible: false });
      pending.get(this)?.({ buttonId: "m-privacy-agree-btn", event: "agree" });
      pending.delete(this);
      this.triggerEvent("agree");
      this.triggerEvent("close");
    },
  },
});
