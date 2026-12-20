import {
  type ComponentLookupOptions,
  getComponentInstance,
} from '../common/utils/context';

export type ToastType = 'info' | 'success' | 'warning' | 'error' | 'loading';
export type MToastTheme = ToastType;
export type MToastPosition = 'top' | 'center';
export type MToastSurface = 'auto' | 'dark' | 'light';
export type MToastDirection = 'auto' | 'row' | 'column';

export interface ToastOptions extends ComponentLookupOptions {
  message?: string;
  title?: string;
  type?: ToastType;
  theme?: MToastTheme;
  description?: string;
  icon?: string;
  position?: MToastPosition;
  surface?: MToastSurface;
  direction?: MToastDirection;
  duration?: number;
  forbidClick?: boolean;
  customStyle?: string;
}
export type MToastOptions = ToastOptions;
interface ToastInstance {
  show: (options: ToastOptions) => void;
  hide: () => void;
}
function invoke(input: string | ToastOptions, type?: ToastType): void {
  const normalized = typeof input === 'string' ? { title: input } : input;
  const options = {
    ...normalized,
    theme: type ?? normalized.theme ?? normalized.type ?? 'info',
  };
  const instance = getComponentInstance<ToastInstance>('#m-toast', options);
  if (instance) instance.show(options);
  else
    wx.showToast({
      title: options.title ?? options.message ?? '',
      icon: 'none',
      duration: options.duration ?? 2000,
    });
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
    invoke(
      {
        position: 'center',
        duration: 0,
        forbidClick: true,
        ...(typeof input === 'string' ? { title: input } : input),
      },
      'loading',
    ),
  hide,
  clear: hide,
};
