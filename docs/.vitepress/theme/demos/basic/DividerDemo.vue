<script setup lang="ts">
import { ref } from "vue";

const dashed = ref(false);
</script>

<template>
  <h3 class="mp-sec">分割线与文字对齐</h3>
  <button
    type="button"
    class="mp-btn mp-btn--default mp-btn--sm"
    :aria-pressed="dashed"
    @click="dashed = !dashed"
  >
    {{ dashed ? "切换为实线" : "切换为虚线" }}
  </button>
  <div class="mp-card divider-card" :class="{ dashed }">
    <div class="dv-row" role="separator"><i /></div>
    <div class="dv-row dv-left"><i /><span>左侧对齐</span><i /></div>
    <div class="dv-row"><i /><span>居中文案</span><i /></div>
    <div class="dv-row dv-right"><i /><span>右侧对齐</span><i /></div>
  </div>
  <h3 class="mp-sec">垂直分割线</h3>
  <div class="mp-card vertical-actions">
    <span>编辑</span
    ><i class="dv-vertical" role="separator" aria-orientation="vertical" /><span
      >分享</span
    ><i
      class="dv-vertical dashed"
      role="separator"
      aria-orientation="vertical"
    /><span>删除</span
    ><i
      class="dv-vertical"
      style="--m-divider-color: var(--m-primary-color)"
      role="separator"
      aria-orientation="vertical"
    /><span>更多</span>
  </div>
  <h3 class="mp-sec">自定义高度与间距</h3>
  <div class="mp-card vertical-actions">
    <span>高度 24px</span
    ><i
      class="dv-vertical"
      style="
        --m-divider-vertical-height: 24px;
        --m-divider-vertical-margin: 12px;
      "
      role="separator"
      aria-orientation="vertical"
    /><span>自定义间距</span>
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
  color: var(--m-text-secondary);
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
.vertical-actions {
  display: flex;
  align-items: center;
  font-size: 13px;
  color: var(--m-primary-color);
}
.dv-vertical {
  flex: none;
  width: 0;
  height: var(--m-divider-vertical-height, 13px);
  margin: 0 var(--m-divider-vertical-margin, 8px);
  border-left: 1px solid var(--m-divider-color, var(--m-border-color));
}
.dv-vertical.dashed {
  border-left-style: dashed;
}
</style>
