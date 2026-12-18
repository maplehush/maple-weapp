import { SuperComponent } from '../common/super-component';
import { buildThemeVarsStyle } from '../common/utils/validator';

export type PopupPlacement = 'bottom' | 'center' | 'top' | 'left' | 'right';

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-overlay'],
  properties: {
    overlayBlur: { type: Boolean, value: true },
    overlay: { type: Boolean, value: true },
    round: { type: Boolean, value: true },
    safeAreaInsetBottom: { type: Boolean, value: true },
    showHandle: { type: Boolean, value: false },
    visible: {
      type: Boolean,
      value: false,
    },
    placement: {
      type: String,
      value: 'bottom' as PopupPlacement,
    },
    closeOnOverlayClick: {
      type: Boolean,
      value: true,
    },
    zIndex: {
      type: Number,
      value: 1000,
    },
    theme: {
      type: String,
      value: 'light',
    },
    themeVars: { type: Object, optionalTypes: [String], value: {} },
  },

  data: { varsStyle: '', realVisible: false, transitionName: 'slide-up' },
  observers: {
    visible(visible: boolean) {
      if (visible) this.setData({ realVisible: true });
    },
    placement(placement: string) {
      const names: Record<string, string> = {
        bottom: 'slide-up',
        top: 'slide-down',
        left: 'slide-left',
        right: 'slide-right',
        center: 'dialog-bounce',
      };
      this.setData({ transitionName: names[placement] || 'slide-up' });
    },
    themeVars(vars: string | Record<string, string | number>) {
      this.setData({
        varsStyle: typeof vars === 'string' ? vars : buildThemeVarsStyle(vars),
      });
    },
  },
  lifetimes: {
    attached() {
      if (this.data.visible) this.setData({ realVisible: true });
    },
  },
  methods: {
    onAfterLeave() {
      if (this.data.visible || !this.data.realVisible) return;
      this.setData({ realVisible: false });
      this.triggerEvent('after-leave');
    },
    onOverlayTap() {
      if (!this.data.visible || !this.data.closeOnOverlayClick) return;
      this.triggerEvent('visible-change', {
        visible: false,
        trigger: 'overlay',
      });
      this.triggerEvent('close', { trigger: 'overlay' });
    },
    noop() {
      // 阻止滚动穿透
    },
  },
});
