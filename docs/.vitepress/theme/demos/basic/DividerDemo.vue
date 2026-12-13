<script setup lang="ts">
import { ref } from 'vue';

const dashed = ref(false);
</script>

<template>
  <h3 class="mp-sec">分割线与文字对齐</h3>
  <button type="button" class="mp-btn mp-btn--default mp-btn--sm" :aria-pressed="dashed" @click="dashed = !dashed">
    {{ dashed ? '切换为实线' : '切换为虚线' }}
  </button>
  <div class="mp-card divider-card" :class="{ dashed }">
    <div class="dv-row" role="separator"><i /></div>
    <div class="dv-row dv-left"><i /><span>左侧对齐</span><i /></div>
    <div class="dv-row"><i /><span>居中文案</span><i /></div>
    <div class="dv-row dv-right"><i /><span>右侧对齐</span><i /></div>
  </div>
</template>

<style scoped>
.divider-card {
  margin-top: 10px;
}
.dv-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 12px 0;
  font-size: 12px;
  color: var(--m-text-color-secondary);
}
.dv-row i {
  flex: 1;
  border-top: 1px solid var(--m-border-level-2-color);
}
.dv-left i:first-child,
.dv-right i:last-child {
  flex: 0.2;
}
.dashed .dv-row i {
  border-top-style: dashed;
}
</style>
