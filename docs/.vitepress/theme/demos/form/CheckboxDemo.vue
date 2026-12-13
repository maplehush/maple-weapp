<script setup lang="ts">
import { ref } from 'vue';

const options = ['纯原生零依赖', '三级 CSS Token', 'Lucide 按需子集图标', '受控 / 非受控双模式'];
const selected = ref(options.slice(0, 2));
</script>

<template>
  <h3 class="mp-sec" aria-live="polite">复选框组（已选 {{ selected.length }} 项）</h3>
  <fieldset class="mp-cell-group" aria-label="组件库特性">
    <label v-for="option in options" :key="option" class="mp-cell is-clickable">
      {{ option }}
      <input v-model="selected" class="mp-option" type="checkbox" :value="option" />
    </label>
  </fieldset>
</template>
