<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">图标与文案形态</h3>
  <div class="mp-card fab-examples">
    <button type="button" class="fab-icon" aria-label="添加" @click="toast?.('添加')">
      <i class="m-icon-glyph m-icon-plus" aria-hidden="true" /></button
    ><button type="button" class="fab-pill" @click="toast?.('新建')">
      <i class="m-icon-glyph m-icon-sparkles" aria-hidden="true" />新建
    </button>
  </div>
</template>
<style scoped>
.fab-examples {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 28px;
  min-height: 160px;
}
.fab-examples button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 48px;
  background: var(--m-primary-color);
  color: #fff;
  box-shadow: 0 5px 16px rgb(var(--m-primary-rgb) / 20%);
  font-size: 14px;
}
.fab-icon {
  width: 48px;
  border-radius: 50%;
}
.fab-pill {
  padding: 0 22px;
  border-radius: 99px;
}
.m-icon-glyph {
  font-size: 22px;
}
</style>
