interface FocusState {
  tapFocused: boolean;
  nativeFocused: boolean;
  tapAt: number;
  timer?: ReturnType<typeof setTimeout>;
  blurTimer?: ReturnType<typeof setTimeout>;
}
const states = new WeakMap<object, FocusState>();
export const optimisticFocusBehavior = Behavior({
  properties: {
    disabled: { type: Boolean, value: false },
    readonly: { type: Boolean, value: false },
  },
  data: { focused: false },
  lifetimes: {
    attached() {
      states.set(this, {
        tapFocused: false,
        nativeFocused: false,
        tapAt: -Infinity,
      });
    },
    detached() {
      this._clearFocusGuard();
      this._clearBlurGuard();
      states.delete(this);
    },
  },
  observers: {
    "disabled, readonly"(disabled: boolean, readonly: boolean) {
      if (!disabled && !readonly) return;
      this._clearFocusGuard();
      this._clearBlurGuard();
      const state = states.get(this);
      if (state) {
        state.tapFocused = false;
        state.nativeFocused = false;
      }
      this._syncFocusedState();
    },
  },
  methods: {
    _syncFocusedState() {
      const state = states.get(this),
        focused = Boolean(state && (state.tapFocused || state.nativeFocused));
      if (focused !== this.data.focused) this.setData({ focused });
    },
    _clearFocusGuard() {
      const state = states.get(this);
      if (state?.timer !== undefined) {
        clearTimeout(state.timer);
        state.timer = undefined;
      }
    },
    _clearBlurGuard() {
      const state = states.get(this);
      if (state?.blurTimer !== undefined) {
        clearTimeout(state.blurTimer);
        state.blurTimer = undefined;
      }
    },
    onControlTap() {
      const state = states.get(this);
      if (!state || this.data.disabled || this.data.readonly) return;
      state.tapAt = Date.now();
      this._clearBlurGuard();
      if (state.nativeFocused) return;
      state.tapFocused = true;
      this._syncFocusedState();
      this._clearFocusGuard();
      state.timer = setTimeout(() => {
        if (states.get(this) !== state) return;
        state.timer = undefined;
        state.tapFocused = false;
        this._syncFocusedState();
      }, 800);
    },
    onFocus(e: WechatMiniprogram.InputFocus) {
      const state = states.get(this);
      if (!state || this.data.disabled || this.data.readonly) return;
      this._clearFocusGuard();
      this._clearBlurGuard();
      const changed = !state.nativeFocused;
      state.tapFocused = false;
      state.nativeFocused = true;
      this._syncFocusedState();
      if (changed) this.triggerEvent("focus", e.detail);
    },
    onKeyboardHeightChange(e: WechatMiniprogram.InputKeyboardHeightChange) {
      if (!states.has(this)) return;
      if (e.detail.height > 0) this._clearFocusGuard();
      this.triggerEvent("keyboardheightchange", e.detail);
    },
    _commitBlur(detail: WechatMiniprogram.InputBlur["detail"]) {
      const state = states.get(this);
      if (!state) return;
      this._clearFocusGuard();
      this._clearBlurGuard();
      state.tapFocused = false;
      state.nativeFocused = false;
      this._syncFocusedState();
      this.triggerEvent("blur", detail);
    },
    onBlur(e: WechatMiniprogram.InputBlur) {
      const state = states.get(this);
      if (!state) return;
      if (this.data.disabled || this.data.readonly) {
        this._commitBlur(e.detail);
        return;
      }
      const delay = 120 - (Date.now() - state.tapAt);
      if (delay > 0) {
        this._clearBlurGuard();
        state.blurTimer = setTimeout(() => {
          if (states.get(this) === state) this._commitBlur(e.detail);
        }, delay);
      } else this._commitBlur(e.detail);
    },
    onActionAreaTap() {},
  },
});
