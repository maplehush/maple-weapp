<script setup lang="ts">
import { ref } from 'vue';
import FloatingPanelPreview from './FloatingPanelPreview.vue';
const contentDraggable = ref(true);
</script>
<template>
  <section id="demo-basic-panel">
    <h3 class="m-demo-section-title">基础三档吸附</h3>
    <p class="mp-desc">预览使用 80 / 220 / 360px，原生用法使用 120 / 360 / 580px。</p>
    <FloatingPanelPreview />
  </section>
  <section id="demo-content-panel">
    <h3 class="m-demo-section-title">允许内容区拖动</h3>
    <label class="mp-cell content-control"
      ><span>允许内容区拖动</span
      ><DemoSwitch v-model="contentDraggable" aria-label="允许内容区拖动"
    /></label>
    <p class="mp-desc">此开关只作用于下方的独立面板；列表顶部向下拖动可收起。</p>
    <FloatingPanelPreview :content-draggable="contentDraggable" :show-controls="false" />
  </section>
</template>
<style scoped>
.content-control {
  border-radius: 9px;
}
.content-control.mp-cell:focus-within:not(:has(:focus-visible)) {
  outline: none;
  box-shadow: none;
}
</style>
