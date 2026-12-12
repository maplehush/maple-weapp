import { SuperComponent } from '../common/super-component';

export type ButtonTheme = 'default' | 'primary' | 'danger';
export type ButtonVariant = 'base' | 'outline' | 'text';
export type ButtonSize = 'small' | 'medium' | 'large';
export type ButtonShape = 'rectangle' | 'round' | 'circle';

SuperComponent({
  externalClasses: ['m-class-icon', 'm-class-content'],

  properties: {
    theme: {
      type: String,
      value: 'default' as ButtonTheme,
    },
    variant: {
      type: String,
      value: 'base' as ButtonVariant,
    },
    size: {
      type: String,
      value: 'medium' as ButtonSize,
    },
    shape: {
      type: String,
      value: 'rectangle' as ButtonShape,
    },
    block: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    loading: {
      type: Boolean,
      value: false,
    },
    icon: {
      type: String,
      value: '',
    },
    openType: {
      type: String,
      value: '',
    },
  },

  methods: {
    onTap(e: WechatMiniprogram.TouchEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent('click', e.detail);
    },
    onChooseAvatar(e: WechatMiniprogram.CustomEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent('chooseavatar', e.detail);
    },
    onNativeEvent(e: WechatMiniprogram.CustomEvent) {
      if (this.data.disabled || this.data.loading) return;
      this.triggerEvent(e.type, e.detail);
    },
  },
});
