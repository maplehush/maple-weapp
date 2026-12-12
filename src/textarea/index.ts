import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

SuperComponent({
  behaviors: [controlledBehavior],

  properties: {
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
      value: '请输入内容',
    },
    maxlength: {
      type: Number,
      value: 200,
    },
    showCount: {
      type: Boolean,
      value: true,
    },
    autoHeight: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    bordered: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    count: 0,
  },

  observers: {
    _innerValue(val: string) {
      const len = typeof val === 'string' ? val.length : 0;
      if (len !== this.data.count) {
        this.setData({ count: len });
      }
    },
  },

  methods: {
    onInput(e: WechatMiniprogram.TextareaInput) {
      if (this.data.disabled) return;
      this._triggerChange(e.detail.value, { cursor: e.detail.cursor });
    },
    onFocus(e: WechatMiniprogram.TextareaFocus) {
      if (this.data.disabled) return;
      this.triggerEvent('focus', e.detail);
    },
    onBlur(e: WechatMiniprogram.TextareaBlur) {
      this.triggerEvent('blur', e.detail);
    },
  },
});
