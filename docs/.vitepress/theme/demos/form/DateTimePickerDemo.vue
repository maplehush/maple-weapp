<script setup lang="ts">
import { ref } from 'vue';
import {
  buildDateState,
  type DateParts,
} from '../../../../../src/common/utils/date-picker';
import WheelColumns from './WheelColumns.vue';
import SelectorSheet from './SelectorSheet.vue';
const visible = ref(false),
  result = ref('');
const config = () => ({
  mode: 'date',
  value: result.value || '2026-12-22',
  startYear: 2020,
  endYear: 2030,
});
const state = ref(buildDateState(config()));
function open() {
  state.value = buildDateState(config());
  visible.value = true;
}
function change(column: number, index: number) {
  const parts = [...state.value.parts] as DateParts;
  parts[state.value.fields[column]] = state.value.columns[column][index].value;
  state.value = buildDateState(config(), parts);
}
function confirm() {
  result.value = state.value.value;
  visible.value = false;
}
</script>
<template>
  <h3 class="m-demo-section-title">选择年月日</h3>
  <button type="button" class="mp-cell is-clickable" @click="open">
    <span>选择日期</span><span>{{ result || '请选择' }}　›</span></button
  ><SelectorSheet
    :visible="visible"
    title="选择日期"
    @cancel="visible = false"
    @confirm="confirm"
    ><WheelColumns
      :columns="state.columns"
      :indexes="state.selectedIndexes"
      @change="change"
  /></SelectorSheet>
</template>
