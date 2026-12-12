import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

export type SearchShape = 'square' | 'round';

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
    placeholder: {
      type: String,
      value: '搜索关键词',
    },
    shape: {
      type: String,
      value: 'round' as SearchShape,
    },
    action: {
      type: String,
      value: '',
    },
    focus: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    clearable: {
      type: Boolean,
      value: true,
    },
  },

  methods: {
    onInput(e: WechatMiniprogram.Input) {
      if (this.data.disabled) return;
      this._triggerChange(e.detail.value);
    },

    onConfirm(e: WechatMiniprogram.InputConfirm) {
      if (this.data.disabled) return;
      this.triggerEvent('search', { value: e.detail.value });
    },

    onClear() {
      if (this.data.disabled) return;
      this._triggerChange('');
      this.triggerEvent('clear');
    },

    onActionTap() {
      if (this.data.disabled) return;
      this.triggerEvent('action-click', { value: this.data._innerValue });
      if (this.data.action === '取消') this.triggerEvent('cancel', { value: this.data._innerValue });
    },
  },
});
