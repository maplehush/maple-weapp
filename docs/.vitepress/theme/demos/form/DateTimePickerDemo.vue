<script setup lang="ts">
import { ref } from "vue";
import {
  buildDateState,
  type DateParts,
} from "../../../../../src/common/utils/date-picker";
import WheelColumns from "./WheelColumns.vue";
import SelectorSheet from "./SelectorSheet.vue";
const visible = ref(false),
  mode = ref("date"),
  bounded = ref(false),
  result = ref("2024-02-29");
const config = () => ({
  mode: mode.value,
  value: result.value,
  startYear: 2020,
  endYear: 2030,
  start: bounded.value
    ? mode.value === "time"
      ? "09:30"
      : mode.value === "year-month"
        ? "2024-02"
        : mode.value === "datetime"
          ? "2024-02-28 09:30"
          : "2024-02-28"
    : "",
  end: bounded.value
    ? mode.value === "time"
      ? "18:15"
      : mode.value === "year-month"
        ? "2026-03"
        : mode.value === "datetime"
          ? "2026-03-05 18:15"
          : "2026-03-05"
    : "",
});
const state = ref(buildDateState(config()));
function open(value: string) {
  mode.value = value;
  state.value = buildDateState(config());
  visible.value = true;
}
function change(column: number, index: number) {
  const parts = [...state.value.parts] as DateParts;
  parts[state.value.fields[column]] = state.value.columns[column][index].value;
  state.value = buildDateState(config(), parts);
}
</script>
<template>
  <h3 class="mp-sec">四种日期时间模式</h3>
  <label class="mp-cell"
    ><span>启用精确起止边界</span><input v-model="bounded" type="checkbox"
  /></label>
  <div class="mp-wrap-row">
    <button
      v-for="value in ['date', 'year-month', 'time', 'datetime']"
      :key="value"
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      @click="open(value)"
    >
      {{ value }}
    </button>
  </div>
  <p class="date-result">已确认：{{ result }}</p>
  <SelectorSheet
    :visible="visible"
    :title="mode"
    @cancel="visible = false"
    @confirm="
      result = state.value;
      visible = false;
    "
  >
    <WheelColumns
      :columns="state.columns"
      :indexes="state.selectedIndexes"
      @change="change"
    />
    <p class="date-result">{{ state.value }}</p></SelectorSheet
  >
</template>
<style scoped>
.date-columns {
  display: flex;
  gap: 4px;
  padding: 32px 10px;
}
.date-columns select {
  flex: 1;
  min-width: 0;
  text-align: center;
  padding: 14px 0;
  border: 1px solid var(--m-border-color);
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  font-size: 13px;
}
.date-result {
  margin: 14px;
  text-align: center;
  font-size: 13px;
  color: var(--m-text-secondary);
}
</style>
