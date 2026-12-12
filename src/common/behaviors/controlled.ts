export const controlledBehavior = Behavior({
  properties: {
    value: {
      type: null,
      value: null as unknown,
    },
    defaultValue: {
      type: null,
      value: null as unknown,
    },
  },

  data: {
    _innerValue: null as unknown,
  },

  lifetimes: {
    attached() {
      const { value, defaultValue } = this.data;
      const isControlled = value !== null && value !== undefined;
      this.setData({
        _innerValue: isControlled ? value : defaultValue,
      });
    },
  },

  observers: {
    value(nextVal: unknown) {
      if (nextVal !== null && nextVal !== undefined && nextVal !== this.data._innerValue) {
        this.setData({ _innerValue: nextVal });
      }
    },
  },

  methods: {
    /**
     * 统一更新值并派发 change 事件：
     * - 非受控模式：立即更新 _innerValue 并派发 change
     * - 受控模式：仅派发 change，等待外部回传新 value
     */
    _triggerChange(nextValue: unknown, extra: Record<string, unknown> = {}) {
      const isControlled = this.data.value !== null && this.data.value !== undefined;
      if (!isControlled) {
        this.setData({ _innerValue: nextValue });
      }
      this.triggerEvent('change', { value: nextValue, ...extra });
    },
  },
});
