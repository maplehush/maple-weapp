<script setup lang="ts">
import { ref } from 'vue';
const selected = ref('a');
const options = [
  { value: 'a', label: '标准配送（免运费）' },
  { value: 'b', label: '次日达特快' },
  { value: 'c', label: '门店自提' },
];
</script>
<template>
  <h3 class="m-demo-section-title">基础单选组</h3>
  <div class="mp-cell-group" role="radiogroup" aria-label="配送方式">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      role="radio"
      :aria-checked="selected === option.value"
      class="mp-cell radio-choice"
      @click="selected = option.value"
    >
      <i :class="{ checked: selected === option.value }" aria-hidden="true" />{{
        option.label
      }}
    </button>
  </div>
  <h3 class="m-demo-section-title">禁用状态</h3>
  <div class="mp-cell-group" role="radiogroup" aria-label="禁用选项">
    <button
      v-for="(label, index) in ['禁用已选', '禁用未选']"
      :key="label"
      type="button"
      role="radio"
      :aria-checked="index === 0"
      disabled
      class="mp-cell radio-choice"
    >
      <i :class="{ checked: index === 0 }" aria-hidden="true" />{{ label }}
    </button>
  </div>
</template>
<style scoped>
.radio-choice {
  justify-content: flex-start;
  gap: 10px;
  font-size: 13px;
}
.radio-choice i {
  display: inline-grid;
  place-items: center;
  width: 18px;
  height: 18px;
  flex: none;
  border: 1.5px solid var(--m-border-color);
  border-radius: 50%;
}
.radio-choice i.checked {
  border-color: var(--m-primary-color);
}
.radio-choice i.checked:after {
  content: '';
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--m-primary-color);
}
.radio-choice:disabled {
  opacity: 0.4;
}
</style>
