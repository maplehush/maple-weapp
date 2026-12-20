export type MTransitionStatus = "idle" | "entering" | "entered" | "leaving";

interface TransitionState {
  revision: number;
  startedAt: number;
  completed: boolean;
  activated: boolean;
  enterTimer?: ReturnType<typeof setTimeout>;
  finishTimer?: ReturnType<typeof setTimeout>;
}
const states = new WeakMap<object, TransitionState>();
const duration = (value: number, fallback: number) =>
  Number.isFinite(value) ? Math.max(0, value) : fallback;

/** Mount first, activate two frames later, unmount only after the exit. */
export const transitionBehavior = Behavior({
  properties: {
    visible: { type: Boolean, value: false },
    enterDuration: { type: Number, value: 280 },
    leaveDuration: { type: Number, value: 220 },
  },
  data: {
    realVisible: false,
    transitionStatus: "idle" as MTransitionStatus,
    transitionActive: false,
    resolvedEnterDuration: 280,
    resolvedLeaveDuration: 220,
  },
  observers: {
    visible(value: boolean) {
      if (!states.has(this)) return;
      if (value) this._enter();
      else this._leave();
    },
    "enterDuration, leaveDuration"() {
      this._syncTransitionDurations();
    },
  },
  lifetimes: {
    attached() {
      states.set(this, {
        revision: 0,
        startedAt: 0,
        completed: false,
        activated: false,
      });
      this._syncTransitionDurations();
      if (this.data.visible) this._enter();
    },
    detached() {
      this._clearTransitionTimers();
      states.delete(this);
    },
  },
  methods: {
    _onTransitionLeft() {},
    _syncTransitionDurations() {
      this.setData({
        resolvedEnterDuration: duration(this.data.enterDuration, 280),
        resolvedLeaveDuration: duration(this.data.leaveDuration, 220),
      });
    },
    _clearTransitionTimers() {
      const state = states.get(this);
      if (!state) return;
      state.revision++;
      if (state.enterTimer !== undefined) clearTimeout(state.enterTimer);
      if (state.finishTimer !== undefined) clearTimeout(state.finishTimer);
      state.enterTimer = state.finishTimer = undefined;
    },
    _enter() {
      const state = states.get(this);
      if (!state || !this.data.visible) return;
      if (
        this.data.transitionStatus === "entering" ||
        (this.data.transitionStatus === "entered" && this.data.transitionActive)
      )
        return;
      this._clearTransitionTimers();
      const revision = state.revision;
      state.completed = false;
      this.triggerEvent("before-enter");
      if (
        states.get(this) !== state ||
        revision !== state.revision ||
        !this.data.visible
      )
        return;
      const activate = () => {
        if (
          states.get(this) !== state ||
          revision !== state.revision ||
          !this.data.visible
        )
          return;
        state.activated = true;
        state.startedAt = Date.now();
        this.setData(
          { transitionStatus: "entered", transitionActive: true },
          () => {
            if (
              states.get(this) !== state ||
              revision !== state.revision ||
              !this.data.visible
            )
              return;
            this.triggerEvent("enter");
            if (
              states.get(this) !== state ||
              revision !== state.revision ||
              !this.data.visible
            )
              return;
            state.finishTimer = setTimeout(() => {
              if (states.get(this) === state && revision === state.revision)
                this._finishEnter();
            }, this.data.resolvedEnterDuration + 120);
          },
        );
      };
      if (this.data.realVisible && state.activated) {
        activate();
        return;
      }
      this.setData(
        {
          realVisible: true,
          transitionStatus: "entering",
          transitionActive: false,
        },
        () => {
          if (
            states.get(this) !== state ||
            revision !== state.revision ||
            !this.data.visible
          )
            return;
          state.enterTimer = setTimeout(activate, 32);
        },
      );
    },
    _leave() {
      const state = states.get(this);
      if (
        !state ||
        this.data.visible ||
        !this.data.realVisible ||
        this.data.transitionStatus === "leaving"
      )
        return;
      this._clearTransitionTimers();
      const revision = state.revision;
      state.completed = false;
      this.triggerEvent("before-leave");
      if (
        states.get(this) !== state ||
        revision !== state.revision ||
        this.data.visible
      )
        return;
      state.startedAt = Date.now();
      this.setData(
        { transitionStatus: "leaving", transitionActive: false },
        () => {
          if (
            states.get(this) !== state ||
            revision !== state.revision ||
            this.data.visible
          )
            return;
          this.triggerEvent("leave");
          if (
            states.get(this) !== state ||
            revision !== state.revision ||
            this.data.visible
          )
            return;
          state.finishTimer = setTimeout(() => {
            if (states.get(this) === state && revision === state.revision)
              this._finishLeave();
          }, this.data.resolvedLeaveDuration + 120);
        },
      );
    },
    onTransitionEnd(event?: WechatMiniprogram.CustomEvent) {
      if (event && event.target.id !== event.currentTarget.id) return;
      const state = states.get(this);
      if (!state) return;
      const leaving = this.data.transitionStatus === "leaving";
      const ms = leaving
        ? this.data.resolvedLeaveDuration
        : this.data.resolvedEnterDuration;
      // Ignore a shorter property transition or an old event after reversal.
      if (Date.now() - state.startedAt < ms - 16) return;
      if (leaving) this._finishLeave();
      else this._finishEnter();
    },
    _finishEnter() {
      const state = states.get(this);
      if (
        !state ||
        state.completed ||
        !this.data.visible ||
        this.data.transitionStatus !== "entered"
      )
        return;
      state.completed = true;
      this._clearTransitionTimers();
      this.triggerEvent("after-enter");
    },
    _finishLeave() {
      const state = states.get(this);
      if (
        !state ||
        state.completed ||
        this.data.visible ||
        !this.data.realVisible ||
        this.data.transitionStatus !== "leaving"
      )
        return;
      state.completed = true;
      this._clearTransitionTimers();
      const revision = state.revision;
      state.activated = false;
      this.setData(
        {
          realVisible: false,
          transitionStatus: "idle",
          transitionActive: false,
        },
        () => {
          if (
            states.get(this) === state &&
            revision === state.revision &&
            !this.data.visible
          ) {
            this.triggerEvent("after-leave");
            this._onTransitionLeft();
          }
        },
      );
    },
  },
});
