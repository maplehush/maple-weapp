import { SuperComponent } from "../common/super-component";
import {
  createCountDownClock,
  countdownDisplay,
} from "../common/utils/count-down";
export type { MCountDownTimeData } from "../common/utils/count-down";
const clocks = new WeakMap<object, ReturnType<typeof createCountDownClock>>();
SuperComponent({
  properties: {
    time: { type: Number, value: 0 },
    format: { type: String, value: "HH:mm:ss" },
    autoStart: { type: Boolean, value: true },
    millisecond: { type: Boolean, value: false },
    theme: { type: String, value: "default" },
    size: { type: String, value: "medium" },
    useSlot: { type: Boolean, value: false },
  },
  data: { ...countdownDisplay(0, "HH:mm:ss") },
  observers: {
    time() {
      this.reset();
    },
    format() {
      clocks.get(this)?.refresh();
    },
    millisecond(value: boolean) {
      clocks.get(this)?.setMillisecond(value);
    },
  },
  lifetimes: {
    attached() {
      const clock = createCountDownClock(
        (remain) => {
          this.setData(countdownDisplay(remain, this.data.format));
          this.$emit("change", this.data.timeData);
        },
        () => this.$emit("finish"),
      );
      clocks.set(this, clock);
      clock.setMillisecond(this.data.millisecond);
      this.reset();
    },
    detached() {
      clocks.get(this)?.dispose();
      clocks.delete(this);
    },
  },
  pageLifetimes: {
    hide() {
      clocks.get(this)?.hide();
    },
    show() {
      clocks.get(this)?.show();
    },
  },
  methods: {
    start() {
      clocks.get(this)?.start();
    },
    pause() {
      clocks.get(this)?.pause();
    },
    reset() {
      clocks.get(this)?.reset(this.data.time, this.data.autoStart);
    },
  },
});
