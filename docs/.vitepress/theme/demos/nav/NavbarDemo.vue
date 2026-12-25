<script setup lang="ts">
import { inject } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="nav-bar">
    <button type="button" aria-label="返回" @click="toast?.('返回操作')">
      <i class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" /></button
    ><strong>页面标题</strong><span />
  </div>
  <h3 class="m-demo-section-title">左对齐与副标题</h3>
  <div class="nav-bar left">
    <div>
      <strong>组件展台</strong>
      <p>maple-weapp v2.1.0</p>
    </div>
  </div>
  <h3 class="m-demo-section-title">自定义右侧插槽</h3>
  <div class="nav-bar custom">
    <button type="button" aria-label="搜索页返回" @click="toast?.('返回操作')">
      <i class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" /></button
    ><strong>搜索</strong>
    <div class="actions">
      <button type="button" aria-label="搜索操作" @click="toast?.('搜索')">
        <i class="m-icon-glyph m-icon-search" aria-hidden="true" /></button
      ><button type="button" aria-label="更多操作" @click="toast?.('更多')">
        <i class="m-icon-glyph m-icon-ellipsis" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
<style scoped>
.nav-bar {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) 64px;
  align-items: center;
  min-height: 52px;
  background: var(--m-bg-container);
  border-radius: 12px;
  color: var(--m-text-primary);
}
.nav-bar strong {
  text-align: center;
  font-size: 15px;
  white-space: nowrap;
}
.nav-bar button {
  display: grid;
  place-items: center;
  width: 32px;
  height: 40px;
}
.nav-bar > button {
  margin-left: 8px;
}
.nav-bar.left {
  display: flex;
  padding: 12px 16px;
}
.left strong {
  text-align: left;
  font-size: 18px;
}
.left p {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin-top: 4px;
}
.actions {
  display: flex;
}
.m-icon-glyph {
  font-size: 18px;
}
</style>
