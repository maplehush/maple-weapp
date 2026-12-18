import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

export type InputAlign = 'left' | 'right';
export type InputStatus = '' | 'default' | 'error' | 'warning';
export type InputVariant = 'outlined' | 'filled' | 'borderless' | 'underlined';

SuperComponent({
  behaviors: [controlledBehavior],

  externalClasses: ['m-class-content', 'm-class-header', 'm-class-icon'],

  properties: {
    variant: { type: String, value: 'outlined' as InputVariant },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: '',
    },
    label: {
      type: String,
      value: '',
    },
    placeholder: {
      type: String,
      value: '请输入',
    },
    type: {
      type: String,
      value: 'text', // text | number | idcard | digit | nickname
    },
    password: {
      type: Boolean,
      value: false,
    },
    clearable: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    maxlength: {
      type: Number,
      value: 140,
    },
    prefixIcon: {
      type: String,
      value: '',
    },
    align: {
      type: String,
      value: 'left' as InputAlign,
    },
    status: {
      type: String,
      value: 'default' as InputStatus,
    },
    tips: {
      type: String,
      value: '',
    },
    bordered: {
      type: Boolean,
      value: true,
    },
  },

  data: {
    focused: false,
    showPassword: false,
  },

  methods: {
    onInput(e: WechatMiniprogram.Input) {
      if (this.data.disabled) return;
      const val = e.detail.value;
      this._triggerChange(val, { cursor: e.detail.cursor });
    },

    onFocus(e: WechatMiniprogram.InputFocus) {
      if (this.data.disabled) return;
      this.setData({ focused: true });
      this.triggerEvent('focus', e.detail);
    },

    onBlur(e: WechatMiniprogram.InputBlur) {
      this.setData({ focused: false });
      this.triggerEvent('blur', e.detail);
    },

    onConfirm(e: WechatMiniprogram.InputConfirm) {
      if (this.data.disabled) return;
      this.triggerEvent('confirm', e.detail);
    },

    onClear() {
      if (this.data.disabled) return;
      this._triggerChange('');
      this.triggerEvent('clear');
    },

    onTogglePassword() {
      if (this.data.disabled) return;
      this.setData({ showPassword: !this.data.showPassword });
    },
  },
});
