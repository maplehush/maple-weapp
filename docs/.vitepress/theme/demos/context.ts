import type { InjectionKey } from 'vue';

export type DemoToast = (
  text: string,
  type?: 'info' | 'success' | 'error',
) => void;
export const demoToastKey: InjectionKey<DemoToast> = Symbol('demoToast');

export const demoScreenKey: InjectionKey<
  import('vue').Ref<HTMLElement | undefined>
> = Symbol('demoScreen');

export const demoOverlayKey: InjectionKey<import('vue').Ref<boolean>> = Symbol('demoOverlay');
