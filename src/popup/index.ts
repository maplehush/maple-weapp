import { SuperComponent } from '../common/super-component';
import { buildThemeVarsStyle } from '../common/utils/validator';

export type PopupPlacement = 'bottom' | 'center' | 'top';

SuperComponent({
  externalClasses: ['m-class-content'],
  properties: {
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

  data: { varsStyle: '' },
  observers: {
    themeVars(vars: string | Record<string, string | number>) {
      this.setData({ varsStyle: typeof vars === 'string' ? vars : buildThemeVarsStyle(vars) });
    },
  },
  methods: {
    onOverlayTap() {
      if (!this.data.closeOnOverlayClick) return;
      this.triggerEvent('visible-change', { visible: false, trigger: 'overlay' });
      this.triggerEvent('close', { trigger: 'overlay' });
    },
    noop() {
      // 阻止滚动穿透
    },
  },
});
