<script setup lang="ts">
import { ref } from 'vue';
const loading = ref(true);
</script>
<template>
  <h3 class="m-demo-section-title">基础占位与切换真实内容</h3>
  <label class="mp-cell"
    ><span>显示骨架态</span><DemoSwitch v-model="loading" aria-label="显示骨架态"
  /></label>
  <div class="mp-card skeleton-card">
    <div v-if="loading" class="skeleton" role="status" aria-label="骨架占位">
      <i class="avatar" />
      <div class="lines"><i class="title" /><i /><i /><i class="short" /></div>
    </div>
    <div v-else class="real-card">
      <strong>数据加载完成后的真实内容</strong>
      <p>maple-weapp 组件文档</p>
    </div>
  </div>
</template>
<style scoped>
.skeleton-card {
  margin-top: 12px;
  min-height: 120px;
}
.skeleton {
  display: flex;
  gap: 14px;
}
.skeleton i {
  position: relative;
  display: block;
  overflow: hidden;
  background: var(--m-fill-color-2);
  border-radius: 5px;
}
.skeleton i:after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, transparent, var(--m-fill-color-3), transparent);
  transform: translateX(-100%);
  animation: shimmer 1.6s infinite;
}
.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50% !important;
  flex: none;
}
.lines {
  flex: 1;
}
.lines i {
  height: 12px;
  margin-bottom: 12px;
}
.lines .title {
  height: 16px;
  width: 60%;
}
.lines .short {
  width: 75%;
}
.real-card strong {
  font-size: 14px;
}
.real-card p {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 16px;
}
@keyframes shimmer {
  to {
    transform: translateX(100%);
  }
}
</style>
