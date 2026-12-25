<script setup lang="ts">
import { ref } from 'vue';
const fixed = ref(false);
</script>
<template>
  <h3 class="m-demo-section-title">基础吸顶</h3>
  <div
    class="sticky-box"
    tabindex="0"
    aria-label="吸顶示例"
    @scroll="fixed = ($event.target as HTMLElement).scrollTop >= 64"
  >
    <p>向下滚动查看吸顶效果</p>
    <div class="sticky-title" role="status">
      {{ fixed ? '已吸顶' : '未吸顶 · 继续向下滚动' }}
    </div>
    <div v-for="n in 20" :key="n" class="mp-cell">内容 {{ n }}</div>
  </div>
</template>
<style scoped>
.sticky-box {
  height: 240px;
  overflow-y: auto;
  overscroll-behavior: contain;
  border-radius: 12px;
  background: var(--m-bg-container);
  position: relative;
}
.sticky-box p {
  height: 64px;
  margin: 0;
  display: flex;
  align-items: center;
  padding: 0 12px;
  box-sizing: border-box;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.sticky-title {
  position: sticky;
  top: 0;
  z-index: 1;
  padding: 14px 12px;
  background: var(--m-primary-color);
  color: #fff;
  font-size: 12px;
}
</style>
