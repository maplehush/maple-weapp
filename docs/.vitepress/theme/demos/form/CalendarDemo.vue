<script setup lang="ts">
import { computed, ref } from 'vue';
import SelectorSheet from './SelectorSheet.vue';
import CalendarPanel from './CalendarPanel.vue';
import {
  selectCalendarDay,
  toDayStart,
  formatDateKey,
  type CalendarConfig,
} from '../../../../../src/common/utils/calendar';
const visible = ref(false),
  mode = ref('single'),
  year = ref(2026),
  month = ref(12),
  selection = ref<number[]>([]);
const config = computed<CalendarConfig>(() => ({
  type: mode.value,
  minDate: '2026-12-01',
  maxDate: '2027-01-31',
  marks: {},
  firstDayOfWeek: 0,
  startText: '入住',
  endText: '离店',
}));
const values = ref<Record<string, number[]>>({
  single: [],
  range: [],
});
const canConfirm = computed(() =>
  mode.value === 'range' ? selection.value.length === 2 : selection.value.length > 0,
);
function open(type: string) {
  mode.value = type;
  selection.value = [...values.value[type]];
  const date = new Date(selection.value[0] ?? toDayStart('2026-12-01'));
  year.value = date.getFullYear();
  month.value = date.getMonth() + 1;
  visible.value = true;
}
function select(ts: number) {
  selection.value = selectCalendarDay(selection.value, ts, mode.value);
}
function confirm() {
  values.value[mode.value] = [...selection.value];
  visible.value = false;
}
</script>
<template>
  <h3 class="m-demo-section-title">单日与区间选择</h3>
  <div class="mp-cell-group">
    <button type="button" class="mp-cell is-clickable" @click="open('single')">
      <span>选择出发日期</span
      ><span
        >{{ values.single.map(formatDateKey).join(' / ') || '请选择' }}　›</span
      ></button
    ><button type="button" class="mp-cell is-clickable" @click="open('range')">
      <span>选择入住区间</span
      ><span>{{ values.range.map(formatDateKey).join(' / ') || '请选择' }}　›</span>
    </button>
  </div>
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
