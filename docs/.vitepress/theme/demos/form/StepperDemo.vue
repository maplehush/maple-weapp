<script setup lang="ts">
import { ref } from 'vue';
const count = ref(1);
function normalize() {
  count.value = Math.max(1, Math.min(10, Math.round(Number(count.value) || 1)));
}
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="mp-cell">
    <span>商品数量</span>
    <div class="stepper">
      <button type="button" aria-label="减少数量" :disabled="count <= 1" @click="count--">
        −</button
      ><input
        v-model.number="count"
        type="number"
        min="1"
        max="10"
        aria-label="商品数量"
        @change="normalize"
        @blur="normalize"
      /><button
        type="button"
        aria-label="增加数量"
        :disabled="count >= 10"
        @click="count++"
      >
        ＋
      </button>
    </div>
  </div>
  <h3 class="m-demo-section-title">禁用状态</h3>
  <div class="mp-cell">
    <span>禁用数量</span>
    <div class="stepper disabled">
      <button type="button" disabled aria-label="禁用减少">−</button
      ><input value="2" disabled aria-label="禁用数量" /><button
        type="button"
        disabled
        aria-label="禁用增加"
      >
        ＋
      </button>
    </div>
  </div>
</template>
<style scoped>
.mp-cell {
  font-size: 13px;
}
.stepper {
  display: flex;
  align-items: center;
  gap: 2px;
}
.stepper button {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  color: var(--m-primary-color);
  background: var(--m-primary-color-light);
  font-size: 20px;
}
.stepper input {
  width: 40px;
  min-width: 0;
  text-align: center;
  background: var(--m-fill-color-1);
  height: 30px;
  border-radius: 5px;
  color: var(--m-text-primary);
  font-size: 13px;
  appearance: textfield;
}
.stepper input::-webkit-inner-spin-button {
  appearance: none;
}
.stepper button:disabled,
.stepper.disabled {
  opacity: 0.4;
}
</style>
