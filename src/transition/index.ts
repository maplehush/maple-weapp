import { SuperComponent } from "../common/super-component";

export type MTransitionName =
  | "fade"
  | "fade-up"
  | "fade-down"
  | "zoom"
  | "dialog-bounce"
  | "slide-up"
  | "slide-down"
  | "slide-left"
  | "slide-right";

SuperComponent<
  {
    inited: boolean;
    display: boolean;
    status: "enter" | "leave" | "";
    phaseClass: string;
    motionDuration: number;
  },
  {
    visible: { type: BooleanConstructor; value: boolean };
    name: { type: StringConstructor; value: string };
    duration: { type: NumberConstructor; value: number };
    enterDuration: { type: NumberConstructor; value: number };
    leaveDuration: { type: NumberConstructor; value: number };
    destroyOnHide: { type: BooleanConstructor; value: boolean };
  },
  {
    enter: () => void;
    leave: () => void;
    onTransitionEnd: (event?: WechatMiniprogram.CustomEvent) => void;
    clearTimers: () => void;
    _duration: (entering: boolean) => number;
  },
  {
    _enterTimer: ReturnType<typeof setTimeout> | null;
    _finishTimer: ReturnType<typeof setTimeout> | null;
    _generation: number;
    _attached: boolean;
    _started: boolean;
    _startedAt: number;
    _phaseDuration: number;
  }
>({
  properties: {
    visible: { type: Boolean, value: false },
    name: { type: String, value: "fade" },
    duration: { type: Number, value: 240 },
    enterDuration: { type: Number, value: -1 },
    leaveDuration: { type: Number, value: -1 },
    destroyOnHide: { type: Boolean, value: false },
  },
  data: {
    inited: false,
    display: false,
    status: "",
    phaseClass: "",
    motionDuration: 240,
  },
  observers: {
    visible(visible: boolean) {
      if (!this._attached) return;
      if (visible) this.enter();
      else this.leave();
    },
  },
  lifetimes: {
    attached() {
      this._attached = true;
      this._generation = this._generation ?? 0;
      if (this.data.visible) this.enter();
    },
    detached() {
      this._attached = false;
      this._generation++;
      this.clearTimers();
    },
  },
  methods: {
    _duration(entering: boolean) {
      const phase = entering
        ? this.data.enterDuration
        : this.data.leaveDuration;
      return Number.isFinite(phase) && phase >= 0
        ? phase
        : Number.isFinite(this.data.duration)
          ? Math.max(0, this.data.duration)
          : 240;
    },
    clearTimers() {
      if (this._enterTimer != null) clearTimeout(this._enterTimer);
      if (this._finishTimer != null) clearTimeout(this._finishTimer);
      this._enterTimer = null;
      this._finishTimer = null;
    },
    enter() {
      if (!this._attached) return;
      this.clearTimers();
      const generation = ++this._generation;
      const { name } = this.data;
      this._started = false;
      this.$emit("before-enter");
      if (
        !this._attached ||
        !this.data.visible ||
        generation !== this._generation
      )
        return;
      this.setData(
        {
          inited: true,
          display: true,
          status: "enter",
          motionDuration: this._duration(true),
          phaseClass: `m-tr--${name}-enter`,
        },
        () => {
          wx.nextTick(() => {
            if (!this._attached || generation !== this._generation) return;
            this._enterTimer = setTimeout(() => {
              if (!this._attached || generation !== this._generation) return;
              this._started = true;
              this._startedAt = Date.now();
              this._phaseDuration = this._duration(true);
              this.setData({
                phaseClass: `m-tr--${name}-enter-active`,
                motionDuration: this._phaseDuration,
              });
              this.$emit("enter");
              if (!this._attached || generation !== this._generation) return;
              const duration = this._phaseDuration;
              this._finishTimer = setTimeout(() => {
                if (this._attached && generation === this._generation)
                  this.onTransitionEnd();
              }, duration + 120);
            }, 32);
          });
        },
      );
    },
    leave() {
      if (!this._attached || !this.data.display) return;
      this.clearTimers();
      const generation = ++this._generation;
      this._started = true;
      this.$emit("before-leave");
      if (
        !this._attached ||
        this.data.visible ||
        generation !== this._generation
      )
        return;
      this._startedAt = Date.now();
      this._phaseDuration = this._duration(false);
      this.setData({
        status: "leave",
        motionDuration: this._phaseDuration,
        phaseClass: `m-tr--${this.data.name}-leave-active`,
      });
      this.$emit("leave");
      if (!this._attached || generation !== this._generation) return;
      const duration = this._phaseDuration;
      this._finishTimer = setTimeout(() => {
        if (this._attached && generation === this._generation)
          this.onTransitionEnd();
      }, duration + 120);
    },
    onTransitionEnd(event?: WechatMiniprogram.CustomEvent) {
      if (event && event.target.id !== event.currentTarget.id) return;
      if (!this._attached || !this._started || !this.data.status) return;
      if (event && Date.now() - this._startedAt < this._phaseDuration - 16)
        return;
      const entering = this.data.status === "enter";
      this.clearTimers();
      this._started = false;
      this.setData({
        status: "",
        phaseClass: "",
        display: entering,
        inited: entering || !this.data.destroyOnHide,
      });
      this.$emit(entering ? "after-enter" : "after-leave");
    },
  },
});
