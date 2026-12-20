<script setup lang="ts">
import { ref } from "vue";
const gutter = ref(10);
const justify = ref("start");
</script>
<template>
  <h3 class="mp-sec">24 栅格与间距</h3>
  <label
    >间距（px）<input v-model.number="gutter" type="range" min="0" max="24"
  /></label>
  <div
    v-for="spans in [
      [8, 8, 8],
      [12, 12],
      [6, 12, 6],
    ]"
    :key="spans.join()"
    class="layout-row"
    :style="{ marginInline: `${-gutter / 2}px` }"
  >
    <div
      v-for="(span, index) in spans"
      :key="index"
      class="layout-col"
      :style="{
        flexBasis: `${(span / 24) * 100}%`,
        paddingInline: `${gutter / 2}px`,
      }"
    >
      <div class="layout-cell">{{ span }}</div>
    </div>
  </div>
  <h3 class="mp-sec">偏移与水平对齐</h3>
  <div class="layout-row">
    <div class="layout-col" style="flex-basis: 33.333%; margin-left: 33.333%">
      <div class="layout-cell">offset 8</div>
    </div>
  </div>
  <select v-model="justify" aria-label="水平对齐">
    <option
      v-for="item in [
        'start',
        'center',
        'end',
        'space-between',
        'space-around',
      ]"
      :key="item"
    >
      {{ item }}
    </option>
  </select>
  <div class="layout-row" :style="{ justifyContent: justify }">
    <div v-for="i in 2" :key="i" class="layout-col" style="flex-basis: 25%">
      <div class="layout-cell">6</div>
    </div>
  </div>
</template>
<style scoped>
.layout-row {
  display: flex;
  flex-wrap: wrap;
  margin-block: 12px;
}
.layout-col {
  box-sizing: border-box;
  min-width: 0;
}
.layout-cell {
  padding: 12px 0;
  text-align: center;
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
  border: 1px solid var(--m-bg-container);
  font-size: 13px;
}
</style>
