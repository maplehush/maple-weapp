import type { InjectionKey } from 'vue';

export type DemoToast = (text: string, type?: 'info' | 'success' | 'error') => void;
export const demoToastKey: InjectionKey<DemoToast> = Symbol('demoToast');
