import { SuperComponent } from "../common/super-component";
import { selectorThemeBehavior } from "../common/behaviors/selector-theme";
import {
  calendarMonth,
  normalizeSelection,
  toDayStart,
  formatDateKey,
  selectCalendarDay,
  type CalendarDayCell,
  type MCalendarMark,
  WEEK_LABELS,
} from "../common/utils/calendar";
export type { MCalendarType, MCalendarMark } from "../common/utils/calendar";
const closing = new WeakSet<object>();
SuperComponent({
  behaviors: [selectorThemeBehavior],
  properties: {
    visible: { type: Boolean, value: false },
    usePopup: { type: Boolean, value: true },
    title: { type: String, value: "选择日期" },
    confirmText: { type: String, value: "确认" },
    type: { type: String, value: "single" },
    value: { type: null, value: null },
    minDate: { type: null, value: "" },
    maxDate: { type: null, value: "" },
    marks: { type: Object, value: {} as Record<string, MCalendarMark> },
    startText: { type: String, value: "开始" },
    endText: { type: String, value: "结束" },
    firstDayOfWeek: { type: Number, value: 0 },
  },
  data: {
    weekdays: WEEK_LABELS,
    viewYear: new Date().getFullYear(),
    viewMonth: new Date().getMonth() + 1,
    monthTitle: "",
    days: [] as CalendarDayCell[],
    selectedList: [] as number[],
    canConfirm: false,
    canPrev: true,
    canNext: true,
  },
  lifetimes: {
    attached() {
      this._syncFromValue(true);
    },
  },
  observers: {
    visible(visible: boolean) {
      if (visible) {
        closing.delete(this);
        this._syncFromValue(true);
      }
    },
    "value, type, usePopup"() {
      this._syncFromValue(false);
    },
    "minDate, maxDate, marks, firstDayOfWeek, startText, endText"() {
      this._renderMonth(
        this.data.viewYear,
        this.data.viewMonth,
        normalizeSelection(
          this.data.type === "single"
            ? this.data.selectedList[0]
            : this.data.selectedList,
          this.data,
        ),
      );
    },
  },
  methods: {
    _syncFromValue(force = false) {
      const list = normalizeSelection(this.data.value, this.data);
      const same =
        list.length === this.data.selectedList.length &&
        list.every((value, i) => value === this.data.selectedList[i]);
      let year = this.data.viewYear,
        month = this.data.viewMonth;
      if (force || !same || !this.data.days.length) {
        let ts = list[0] ?? toDayStart(new Date());
        const min = toDayStart(this.data.minDate),
          max = toDayStart(this.data.maxDate);
        if (Number.isFinite(min) && ts < min) ts = min;
        if (Number.isFinite(max) && ts > max) ts = max;
        const date = new Date(ts);
        year = date.getFullYear();
        month = date.getMonth() + 1;
      }
      this._renderMonth(year, month, list);
    },
    _renderMonth(year: number, month: number, selectedList: number[]) {
      const min = toDayStart(this.data.minDate),
        max = toDayStart(this.data.maxDate);
      const ordinal = year * 12 + month;
      if (Number.isFinite(min)) {
        const date = new Date(min);
        if (ordinal < date.getFullYear() * 12 + date.getMonth() + 1) {
          year = date.getFullYear();
          month = date.getMonth() + 1;
        }
      }
      if (Number.isFinite(max) && (!Number.isFinite(min) || min <= max)) {
        const date = new Date(max);
        if (year * 12 + month > date.getFullYear() * 12 + date.getMonth() + 1) {
          year = date.getFullYear();
          month = date.getMonth() + 1;
        }
      }
      this.setData({
        ...calendarMonth(year, month, selectedList, this.data),
        viewYear: year,
        viewMonth: month,
        selectedList,
      });
    },
    onPrevMonth() {
      if (!this.data.canPrev) return;
      const y =
          this.data.viewMonth === 1
            ? this.data.viewYear - 1
            : this.data.viewYear,
        m = this.data.viewMonth === 1 ? 12 : this.data.viewMonth - 1;
      this._renderMonth(y, m, this.data.selectedList);
    },
    onNextMonth() {
      if (!this.data.canNext) return;
      const y =
          this.data.viewMonth === 12
            ? this.data.viewYear + 1
            : this.data.viewYear,
        m = this.data.viewMonth === 12 ? 1 : this.data.viewMonth + 1;
      this._renderMonth(y, m, this.data.selectedList);
    },
    result() {
      const list = [...this.data.selectedList];
      return {
        value: this.data.type === "single" ? list[0] : list,
        formatted:
          this.data.type === "single"
            ? formatDateKey(list[0])
            : list.map(formatDateKey),
      };
    },
    onDayTap(e: WechatMiniprogram.BaseEvent) {
      if (this.data.usePopup && (!this.data.visible || closing.has(this)))
        return;
      const index = Number(e.currentTarget.dataset.index);
      if (!Number.isInteger(index)) return;
      const cell = this.data.days[index];
      if (!cell || cell.empty || cell.disabled) return;
      const list = selectCalendarDay(
        this.data.selectedList,
        cell.timestamp,
        this.data.type,
      );
      this._renderMonth(this.data.viewYear, this.data.viewMonth, list);
      this.$emit("select", this.result());
    },
    onConfirm() {
      if (
        !this.data.canConfirm ||
        (this.data.usePopup && (!this.data.visible || closing.has(this)))
      )
        return;
      if (this.data.usePopup) closing.add(this);
      const payload = this.result();
      this.$emit("confirm", payload);
      this.$emit("change", payload);
      if (this.data.usePopup) this.$emit("visible-change", { visible: false });
    },
    onClose() {
      if (!this.data.usePopup || !this.data.visible || closing.has(this))
        return;
      closing.add(this);
      this.$emit("close");
      this.$emit("visible-change", { visible: false });
    },
    onPopupVisibleChange(
      e: WechatMiniprogram.CustomEvent<{ visible: boolean }>,
    ) {
      if (!e.detail.visible) this.onClose();
    },
  },
});
