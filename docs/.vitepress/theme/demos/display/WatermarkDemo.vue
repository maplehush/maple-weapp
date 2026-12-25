<script setup lang="ts">
import { ref } from 'vue';
import WatermarkLayer from './WatermarkLayer.vue';
const clicks = ref(0);
</script>
<template>
  <h3 class="m-demo-section-title">局部文字水印</h3>
  <WatermarkLayer content="maple-weapp" :rotate="-22" font-color="rgba(128,128,128,0.14)"
    ><div class="mp-card watermark-content">
      <strong>受水印保护的内容区域</strong>
      <p>内容标识不会遮挡操作。</p>
      <button type="button" class="mp-btn mp-btn--primary mp-btn--sm" @click="clicks++">
        验证内容点击
      </button>
      <p role="status">已点击 {{ clicks }} 次</p>
    </div></WatermarkLayer
  >
</template>
<style scoped>
.watermark-content {
  min-height: 220px;
  padding: 24px;
  box-sizing: border-box;
}
.watermark-content strong {
  font-size: 14px;
}
.watermark-content p {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin: 18px 0;
}
</style>
