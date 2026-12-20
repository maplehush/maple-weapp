import { SuperComponent } from "../common/super-component";
import type { MThemeMode } from "../common/utils/theme-context";
import { buildThemeVarsStyle } from "../common/utils/validator";
import type {
  MDialogButtonLayout,
  MDialogConfirmTheme,
  MDialogOptions,
} from "./dialog";

SuperComponent<
  {
    innerVisible: boolean;
    realVisible: boolean;
    innerOverlayBlur: boolean;
    innerTheme: MThemeMode;
    innerThemeVars: string;
    innerTitle: string;
    innerContent: string;
    innerConfirmText: string;
    innerCancelText: string;
    innerShowCancel: boolean;
    innerConfirmTheme: MDialogConfirmTheme;
    innerButtonLayout: MDialogButtonLayout;
    innerCloseOnOverlayClick: boolean;
  },
  {
    visible: { type: BooleanConstructor; value: boolean };
    overlayBlur: { type: BooleanConstructor; value: boolean };
    zIndex: { type: NumberConstructor; value: number };
    theme: { type: StringConstructor; value: string };
    themeVars: {
      type: ObjectConstructor;
      optionalTypes: [StringConstructor];
      value: Record<string, string | number>;
    };
    title: { type: StringConstructor; value: string };
    content: { type: StringConstructor; value: string };
    confirmText: { type: StringConstructor; value: string };
    cancelText: { type: StringConstructor; value: string };
    showCancel: { type: BooleanConstructor; value: boolean };
    confirmTheme: { type: StringConstructor; value: string };
    buttonLayout: { type: StringConstructor; value: string };
    closeOnOverlayClick: { type: BooleanConstructor; value: boolean };
  },
  {
    open: (options: MDialogOptions) => Promise<boolean>;
    _syncTheme: () => void;
    close: (result?: boolean) => void;
    onCancel: () => void;
    onConfirm: () => void;
    _finish: (confirmed: boolean, trigger: string) => void;
    onOverlayTap: () => void;
    noop: () => void;
    onAfterLeave: () => void;
  },
  {
    _resolver: ((confirmed: boolean) => void) | null;
    _themeOptions: Pick<MDialogOptions, "theme" | "themeVars"> | null;
  }
>({
  externalClasses: [
    "m-class-header",
    "m-class-content",
    "m-class-footer",
    "m-class-overlay",
    "m-class-body",
  ],

  properties: {
    overlayBlur: { type: Boolean, value: false },
    zIndex: { type: Number, value: 1100 },
    theme: {
      type: String,
      value: "light",
    },
    themeVars: {
      type: Object,
      optionalTypes: [String],
      value: {},
    },
    visible: {
      type: Boolean,
      value: false,
    },
    title: {
      type: String,
      value: "",
    },
    content: {
      type: String,
      value: "",
    },
    confirmText: {
      type: String,
      value: "确认",
    },
    cancelText: {
      type: String,
      value: "取消",
    },
    showCancel: {
      type: Boolean,
      value: true,
    },
    confirmTheme: {
      type: String,
      value: "primary",
    },
    buttonLayout: {
      type: String,
      value: "horizontal",
    },
    closeOnOverlayClick: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    innerOverlayBlur: false,
    innerTheme: "light",
    innerThemeVars: "",
    innerVisible: false,
    realVisible: false,
    innerTitle: "",
    innerContent: "",
    innerConfirmText: "确认",
    innerCancelText: "取消",
    innerShowCancel: true,
    innerConfirmTheme: "primary",
    innerButtonLayout: "horizontal",
    innerCloseOnOverlayClick: false,
  },

  observers: {
    innerVisible(visible: boolean) {
      if (visible) this.setData({ realVisible: true });
    },
    overlayBlur(value: boolean) {
      if (!this._resolver) this.setData({ innerOverlayBlur: value });
    },
    "theme, themeVars"() {
      this._syncTheme();
    },
    "visible, title, content, confirmText, cancelText, showCancel, confirmTheme, buttonLayout, closeOnOverlayClick"(
      visible: boolean,
      title: string,
      content: string,
      confirmText: string,
      cancelText: string,
      showCancel: boolean,
      confirmTheme: string,
      buttonLayout: string,
      closeOnOverlayClick: boolean,
    ) {
      if (this._resolver) return;
      this._syncTheme();
      this.setData({
        innerVisible: visible,
        innerOverlayBlur: this.data.overlayBlur,
        innerTitle: title,
        innerContent: content,
        innerConfirmText: confirmText || "确认",
        innerCancelText: cancelText || "取消",
        innerShowCancel: showCancel,
        innerConfirmTheme: confirmTheme === "danger" ? "danger" : "primary",
        innerButtonLayout:
          buttonLayout === "vertical" ? "vertical" : "horizontal",
        innerCloseOnOverlayClick: closeOnOverlayClick,
      });
    },
  },

  lifetimes: {
    detached() {
      this._themeOptions = null;
      if (this._resolver) {
        this._resolver(false);
        this._resolver = null;
      }
    },
  },

  methods: {
    onAfterLeave() {
      if (!this.data.innerVisible && this.data.realVisible) {
        this.setData({ realVisible: false });
        this.$emit("after-leave");
      }
    },
    _syncTheme() {
      const theme = this._themeOptions?.theme ?? this.data.theme;
      const vars = this._themeOptions?.themeVars ?? this.data.themeVars;
      this.setData({
        innerTheme: theme === "dark" ? "dark" : "light",
        innerThemeVars:
          typeof vars === "string" ? vars : buildThemeVarsStyle(vars),
      });
    },

    open(options: MDialogOptions): Promise<boolean> {
      this._themeOptions = {
        theme: options.theme,
        themeVars: options.themeVars,
      };
      this._syncTheme();
      if (this._resolver) {
        this._resolver(false);
        this._resolver = null;
      }

      return new Promise((resolve) => {
        this._resolver = resolve;
        this.setData({
          innerVisible: true,
          innerOverlayBlur: options.overlayBlur ?? this.data.overlayBlur,
          innerTitle: options.title ?? "",
          innerContent: options.content ?? "",
          innerConfirmText: options.confirmText || "确认",
          innerCancelText: options.cancelText || "取消",
          innerShowCancel: options.showCancel ?? true,
          innerConfirmTheme:
            options.confirmTheme === "danger" ? "danger" : "primary",
          innerButtonLayout:
            options.buttonLayout === "vertical" ? "vertical" : "horizontal",
          innerCloseOnOverlayClick: options.closeOnOverlayClick ?? false,
        });
      });
    },

    close(result = false) {
      this._themeOptions = null;
      this.setData({ innerVisible: false });
      if (this._resolver) {
        const resolve = this._resolver;
        this._resolver = null;
        resolve(result);
      }
    },

    onCancel() {
      this._finish(false, "cancel");
    },

    onConfirm() {
      this._finish(true, "confirm");
    },

    _finish(confirmed: boolean, trigger: string) {
      if (!this.data.innerVisible) return;
      const resolve = this._resolver;
      this._resolver = null;
      this.setData({ innerVisible: false });
      this._themeOptions = null;
      resolve?.(confirmed);
      this.$emit(confirmed ? "confirm" : "cancel", { trigger });
      this.$emit("visible-change", { visible: false, trigger });
    },

    onOverlayTap() {
      if (this.data.innerCloseOnOverlayClick) this._finish(false, "overlay");
    },

    noop() {
      // Block touch scrolling and taps from reaching the mask.
    },
  },
});
