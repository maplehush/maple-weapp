<script setup lang="ts">
import { ref } from "vue";
const options = [
  "纯原生零依赖",
  "三级 CSS Token",
  "Lucide 按需子集图标",
  "受控 / 非受控双模式",
];
const selected = ref(options.slice(0, 2));
</script>
<template>
  <h3 class="mp-sec" aria-live="polite">
    复选框组（已选 {{ selected.length }} 项）
  </h3>
  <fieldset class="mp-cell-group" aria-label="组件库特性">
    <label v-for="option in options" :key="option" class="mp-cell is-clickable"
      >{{ option
      }}<input
        v-model="selected"
        class="checkbox-mark"
        type="checkbox"
        :value="option"
    /></label>
  </fieldset>
  <h3 class="mp-sec">禁用状态</h3>
  <label class="mp-cell disabled-label"
    >禁用已选<input class="checkbox-mark" type="checkbox" checked disabled
  /></label>
  <label class="mp-cell disabled-label"
    >禁用未选<input class="checkbox-mark" type="checkbox" disabled
  /></label>
</template>
<style scoped>
.checkbox-mark {
  appearance: none;
  display: grid;
  place-content: center;
  flex: none;
  width: 19px;
  height: 19px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 5px;
  background: var(--m-bg-container);
  transition:
    background-color 150ms,
    border-color 150ms;
}
.checkbox-mark::before {
  content: "";
  width: 12px;
  height: 12px;
  color: white;
  background: currentcolor;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
  transform: scale(0.5);
  opacity: 0;
  transition:
    transform 180ms var(--m-motion-ease-spring),
    opacity 120ms;
}
.checkbox-mark:checked {
  background: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
.checkbox-mark:checked::before {
  transform: scale(1);
  opacity: 1;
  opacity: 1;
}
.checkbox-mark:disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
}
.checkbox-mark:disabled::before {
  color: var(--m-disabled-text);
}
.disabled-label {
  color: var(--m-disabled-text);
}
</style>
