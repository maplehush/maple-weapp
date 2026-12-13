<script setup lang="ts">
import { inject, ref } from 'vue';

import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const localDark = ref(false);
</script>

<template>
  <h3 class="mp-sec">局部主题作用域</h3>
  <div class="mp-card" :class="localDark ? 'm-theme-dark' : 'm-theme-light'">
    <div class="scope-controls">
      <span>{{ localDark ? '局部深色' : '局部浅色' }}</span>
      <button
        type="button"
        class="mp-btn mp-btn--default mp-btn--sm"
        :aria-pressed="localDark"
        @click="localDark = !localDark"
      >
        {{ localDark ? '切回浅色' : '切换深色' }}
      </button>
    </div>
    <button type="button" class="mp-btn mp-btn--primary mp-btn--block" @click="toast?.('作用域内主按钮点击')">
      作用域内主按钮
    </button>
  </div>
</template>

<style scoped>
.scope-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 13px;
  color: var(--m-text-color-primary);
}
</style>
