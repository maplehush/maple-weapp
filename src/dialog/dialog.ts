import {
  type ComponentLookupOptions,
  getComponentInstance,
} from "../common/utils/context";
import type { MThemeMode } from "../common/utils/theme-context";

export type DialogConfirmTheme = "primary" | "danger";
export type MDialogConfirmTheme = DialogConfirmTheme;
export type MDialogThemeVars = string | Record<string, string | number>;
export type MDialogButtonLayout = "horizontal" | "vertical";

export interface DialogOptions extends ComponentLookupOptions {
  theme?: MThemeMode;
  themeVars?: MDialogThemeVars;
  title?: string;
  content?: string;
  confirmText?: string;
  cancelText?: string;
  showCancel?: boolean;
  confirmTheme?: DialogConfirmTheme;
  buttonLayout?: MDialogButtonLayout;
  closeOnOverlayClick?: boolean;
  overlayBlur?: boolean;
}
export type MDialogOptions = DialogOptions;

interface DialogInstance {
  open: (options: DialogOptions) => Promise<boolean>;
  close: (result?: boolean) => void;
}
function open(options: DialogOptions, showCancel: boolean): Promise<boolean> {
  const inst = getComponentInstance<DialogInstance>("#m-dialog", options);
  if (!inst) {
    console.warn('[maple-weapp] 未找到 <m-dialog id="m-dialog" /> 节点');
    return Promise.resolve(false);
  }
  return inst.open({ showCancel, ...options });
}
export const Dialog = {
  confirm: (options: DialogOptions) => open(options, true),
  alert: (options: DialogOptions) => open(options, false),
  close(options: ComponentLookupOptions = {}): void {
    getComponentInstance<DialogInstance>("#m-dialog", options)?.close(false);
  },
};
