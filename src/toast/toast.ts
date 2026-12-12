import { type ComponentLookupOptions, getComponentInstance } from '../common/utils/context';

export type ToastType = 'info' | 'success' | 'warning' | 'error' | 'loading';
export type MToastTheme = ToastType;
export interface ToastOptions extends ComponentLookupOptions {
  message: string;
  type?: ToastType;
  description?: string;
  duration?: number;
}
export type MToastOptions = ToastOptions;
interface ToastInstance {
  show: (options: ToastOptions) => void;
  hide: () => void;
}
function invoke(input: string | ToastOptions, type?: ToastType): void {
  const options: ToastOptions =
    typeof input === 'string'
      ? { message: input, type: type ?? 'info' }
      : { ...input, type: type ?? input.type ?? 'info' };
  const inst = getComponentInstance<ToastInstance>('#m-toast', options);
  if (inst) inst.show(options);
  else wx.showToast({ title: options.message, icon: 'none', duration: options.duration ?? 2000 });
}
function hide(options: ComponentLookupOptions = {}): void {
  getComponentInstance<ToastInstance>('#m-toast', options)?.hide();
}
export const Toast = {
  show: (input: string | ToastOptions) => invoke(input),
  info: (input: string | ToastOptions) => invoke(input, 'info'),
  success: (input: string | ToastOptions) => invoke(input, 'success'),
  error: (input: string | ToastOptions) => invoke(input, 'error'),
  warning: (input: string | ToastOptions) => invoke(input, 'warning'),
  loading: (input: string | ToastOptions) =>
    invoke(typeof input === 'string' ? { message: input, duration: 0 } : { duration: 0, ...input }, 'loading'),
  hide,
  clear: hide,
};
