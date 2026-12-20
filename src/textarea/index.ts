import { optimisticFocusBehavior } from '../common/behaviors/optimistic-focus';
import { cursorColorBehavior } from '../common/behaviors/cursor-color';
import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

export type TextareaVariant =
  'outlined' | 'filled' | 'borderless' | 'underlined';
export type TextareaStatus = '' | 'error' | 'warning';

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-icon'],
  behaviors: [controlledBehavior, cursorColorBehavior, optimisticFocusBehavior],

  properties: {
    minRows: { type: Number, value: 2 },
    maxRows: { type: Number, value: 0 },
    showGrip: { type: Boolean, value: true },
    errorMessage: { type: String, value: '' },
    variant: { type: String, value: 'outlined' as TextareaVariant },
    status: { type: String, value: '' as TextareaStatus },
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
      value: true,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    bordered: { type: null, value: null },
  },

  data: {
    caretToken: '--m-textarea-caret-color',
    count: 0,
    useAutoHeight: true,
    lockedHeight: '',
    resolvedMinRows: 2,
    focused: false,
  },

  observers: {
    'minRows, maxRows, autoHeight'() {
      this.syncRows(1);
    },
    _innerValue(val: string) {
      const len = typeof val === 'string' ? val.length : 0;
      if (!len) this.syncRows(1);
      if (len !== this.data.count) {
        this.setData({ count: len });
      }
    },
  },

  methods: {
    syncRows(lineCount: number) {
      const min = Number.isFinite(this.data.minRows)
        ? Math.max(1, Math.floor(this.data.minRows))
        : 2;
      const max =
        Number.isFinite(this.data.maxRows) && this.data.maxRows > 0
          ? Math.max(min, Math.floor(this.data.maxRows))
          : 0;
      const capped = this.data.autoHeight && max > 0 && lineCount >= max;
      const useAutoHeight = this.data.autoHeight && !capped;
      const lockedHeight = useAutoHeight
        ? ''
        : `${(capped ? max : min) * 44}rpx`;
      if (
        useAutoHeight !== this.data.useAutoHeight ||
        lockedHeight !== this.data.lockedHeight ||
        min !== this.data.resolvedMinRows
      ) {
        this.setData({ useAutoHeight, lockedHeight, resolvedMinRows: min });
      }
    },
    onLineChange(e: WechatMiniprogram.TextareaLineChange) {
      this.syncRows(e.detail.lineCount || 1);
      this.triggerEvent('line-change', e.detail);
    },
    onInput(e: WechatMiniprogram.TextareaInput) {
      if (this.data.disabled || this.data.readonly) return;
      this._triggerChange(e.detail.value, { cursor: e.detail.cursor });
    },
  },
});
