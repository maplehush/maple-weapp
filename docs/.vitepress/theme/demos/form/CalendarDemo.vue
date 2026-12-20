<script setup lang="ts">
import { computed, ref } from "vue";
import SelectorSheet from "./SelectorSheet.vue";
import CalendarPanel from "./CalendarPanel.vue";
import {
  normalizeSelection,
  selectCalendarDay,
  toDayStart,
  formatDateKey,
  type CalendarConfig,
} from "../../../../../src/common/utils/calendar";
const visible = ref(false),
  mode = ref("single"),
  year = ref(2024),
  month = ref(2),
  selection = ref<number[]>([]),
  inline = ref([toDayStart("2024-02-29")]),
  inlineYear = ref(2024),
  inlineMonth = ref(2),
  result = ref("尚未选择");
const marks = {
  "2024-02-10": { bottom: "休", disabled: true },
  "2024-02-14": { bottom: "¥399" },
  "2024-02-29": { bottom: "闰日" },
};
const config = computed<CalendarConfig>(() => ({
  type: mode.value,
  minDate: "2024-02-01",
  maxDate: "2024-03-31",
  marks,
  firstDayOfWeek: 0,
  startText: "入住",
  endText: "离店",
}));
const inlineConfig: CalendarConfig = {
  type: "single",
  minDate: "2024-02-01",
  maxDate: "2024-03-31",
  marks,
  firstDayOfWeek: 1,
  startText: "开始",
  endText: "结束",
};
const values = ref<Record<string, number[]>>({
  single: [toDayStart("2024-02-29")],
  multiple: [],
  range: [],
});
const canConfirm = computed(() =>
  mode.value === "range"
    ? selection.value.length === 2
    : selection.value.length > 0,
);
function open(type: string) {
  mode.value = type;
  selection.value = [...values.value[type]];
  const date = new Date(selection.value[0] ?? toDayStart("2024-02-01"));
  year.value = date.getFullYear();
  month.value = date.getMonth() + 1;
  visible.value = true;
}
function select(ts: number) {
  selection.value = selectCalendarDay(selection.value, ts, mode.value);
}
function confirm() {
  values.value[mode.value] = [...selection.value];
  result.value = selection.value.map(formatDateKey).join(" / ");
  visible.value = false;
}
</script>
<template>
  <h3 class="mp-sec">弹窗单选</h3>
  <button type="button" class="mp-cell is-clickable" @click="open('single')">
    选择单个日期<i class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" />
  </button>
  <h3 class="mp-sec">弹窗区间选择</h3>
  <button type="button" class="mp-btn mp-btn--primary" @click="open('range')">
    选择入住 / 离店
  </button>
  <h3 class="mp-sec">多选与自定义角标</h3>
  <button
    type="button"
    class="mp-btn mp-btn--default"
    @click="open('multiple')"
  >
    选择多个日期
  </button>
  <p class="calendar-result">已确认：{{ result }}</p>
  <h3 class="mp-sec">页面内嵌平铺模式</h3>
  <div class="calendar-card">
    <CalendarPanel
      :year="inlineYear"
      :month="inlineMonth"
      :selection="inline"
      :config="inlineConfig"
      @month="
        (y, m) => {
          inlineYear = y;
          inlineMonth = m;
        }
      "
      @select="(ts) => (inline = [ts])"
    />
  </div>
  <p class="calendar-result">内嵌已选：{{ formatDateKey(inline[0]) }}</p>
  <SelectorSheet
    :visible="visible"
    title="选择日期"
    :disabled="!canConfirm"
    @cancel="visible = false"
    @confirm="confirm"
    ><CalendarPanel
      :year="year"
      :month="month"
      :selection="selection"
      :config="config"
      @month="
        (y, m) => {
          year = y;
          month = m;
        }
      "
      @select="select"
  /></SelectorSheet>
</template>
<style scoped>
.calendar-result {
  margin: 12px 0;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.calendar-card {
  overflow: hidden;
  border-radius: 12px;
}
</style>
