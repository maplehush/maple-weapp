<script setup lang="ts">
import { ref } from "vue";
import { withBase } from "vitepress";
import WatermarkLayer from "./WatermarkLayer.vue";
const multi = ref(false),
  full = ref(false),
  image = ref(false),
  rotate = ref(-22),
  opacity = ref(1),
  clicks = ref(0),
  error = ref("");
</script>
<template>
  <h3 class="mp-sec">动态文字 / 图片水印</h3>
  <label class="mp-cell"
    >多行文字<input v-model="multi" type="checkbox" /></label
  ><label class="mp-cell"
    >图片优先<input v-model="image" type="checkbox" /></label
  ><label class="mp-cell"
    >全屏覆盖<input v-model="full" type="checkbox" /></label
  ><label class="mp-cell"
    >旋转角度 {{ rotate }}°<input
      v-model.number="rotate"
      aria-label="旋转角度"
      type="range"
      min="-90"
      max="90" /></label
  ><label class="mp-cell"
    >透明度<input
      v-model.number="opacity"
      aria-label="透明度"
      type="range"
      min="0"
      max="1"
      step="0.1"
  /></label>
  <WatermarkLayer
    :content="multi ? ['Maple Weapp', '内部预览'] : 'Maple Weapp'"
    :image="image ? withBase('/images/stroll-fab.png') : ''"
    :rotate="rotate"
    :full-page="full"
    :opacity="opacity"
    @error="error = $event"
    ><div class="watermark-content">
      <h4>水印内容区</h4>
      <p>水印不拦截点击，也不拦截滚动。</p>
      <button class="mp-btn mp-btn--primary" @click="clicks++">
        验证水印下方点击
      </button>
      <p role="status">已点击 {{ clicks }} 次</p>
      <div v-for="n in 6" :key="n" class="mp-cell">演示内容 {{ n }}</div>
    </div></WatermarkLayer
  >
  <p v-if="error" role="alert">{{ error }}</p>
</template>
<style scoped>
.watermark-content {
  padding: 20px;
  margin: 12px;
  border: 1px solid var(--m-border-color);
  border-radius: 12px;
  min-height: 260px;
  background: var(--m-bg-container);
}
.watermark-content p {
  margin: 14px 0;
  color: var(--m-text-secondary);
}
.watermark-content h4 {
  font-weight: 600;
}
</style>
