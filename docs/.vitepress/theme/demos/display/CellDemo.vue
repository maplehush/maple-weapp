<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
</script>

<template>
  <h3 class="mp-sec">圆角分组卡片</h3>
  <div class="mp-cell-group">
    <button type="button" class="mp-cell is-clickable" @click="toast?.('进入外观设置')">
      <span>外观与主题</span>
      <span style="font-size: 12px; color: var(--m-text-color-secondary)">默认蓝 ›</span>
    </button>
    <div class="mp-cell">
      <span>当前版本</span>
      <span class="mp-tag">v1.0.0</span>
    </div>
  </div>
</template>
