<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const themes = [
  { theme: 'primary', label: '主色链接' },
  { theme: 'default', label: '默认链接' },
  { theme: 'danger', label: '危险链接' },
  { theme: 'success', label: '成功链接' },
];
</script>
<template>
  <h3 class="m-demo-section-title">主题颜色</h3>
  <div class="mp-card mp-wrap-row">
    <button
      v-for="item in themes"
      :key="item.theme"
      type="button"
      class="link"
      :class="item.theme"
      @click="toast?.(item.label)"
    >
      {{ item.label }}
    </button>
  </div>
  <h3 class="m-demo-section-title">下划线与图标</h3>
  <div class="mp-card mp-wrap-row">
    <button type="button" class="link primary underline" @click="toast?.('带下划线链接')">
      带下划线链接</button
    ><button type="button" class="link primary" @click="toast?.('查看详情')">
      查看详情<i class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" />
    </button>
  </div>
  <h3 class="m-demo-section-title">禁用状态</h3>
  <div class="mp-card mp-wrap-row">
    <button type="button" class="link primary" disabled>禁用链接</button
    ><button type="button" class="link default" disabled>默认禁用链接</button>
  </div>
</template>
<style scoped>
.link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 14px;
  margin: 8px 4px;
}
.primary {
  color: var(--m-primary-color);
}
.default {
  color: var(--m-text-primary);
}
.danger {
  color: var(--m-danger-color);
}
.success {
  color: var(--m-success-color);
}
.underline {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.link:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
