<script setup lang="ts">
import { ref } from 'vue';
const visible = ref(true);
</script>
<template>
  <h3 class="m-demo-section-title">滚动通告与可关闭</h3>
  <div class="notice info">
    <i class="m-icon-glyph m-icon-info" aria-hidden="true" />
    <div class="notice-window">
      <span class="notice-marquee"
        >maple-weapp v2.1.0 正式发布，现已包含 68 套组件（80 个原生组件）。</span
      >
    </div>
  </div>
  <div v-if="visible" class="notice warning">
    <i class="m-icon-glyph m-icon-circle-alert" aria-hidden="true" /><span
      >系统将于今晚 23:00 进行例行维护，请提前保存数据。</span
    ><button type="button" aria-label="关闭维护通告" @click="visible = false">×</button>
  </div>
</template>
<style scoped>
.notice {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  border-radius: 10px;
  font-size: 12px;
  line-height: 1.5;
  margin-bottom: 14px;
}
.notice > i,
.notice > button {
  flex: none;
}
.notice > span {
  flex: 1;
}
.info {
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
}
.warning {
  background: rgb(var(--m-warning-rgb) / 12%);
  color: var(--m-warning-color);
}
.notice-window {
  overflow: hidden;
  flex: 1;
  min-width: 0;
}
.notice-marquee {
  display: inline-block;
  white-space: nowrap;
  animation: marquee 14s linear infinite;
}
@keyframes marquee {
  0%,
  15% {
    transform: translateX(0);
  }
  100% {
    transform: translateX(-100%);
  }
}
@media (prefers-reduced-motion: reduce) {
  .notice-marquee {
    animation: none;
  }
}
</style>
