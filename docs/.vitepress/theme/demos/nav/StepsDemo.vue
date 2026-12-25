<script setup lang="ts">
import { ref } from 'vue';
import StepsPreview from './StepsPreview.vue';
const current = ref(0);
</script>
<template>
  <h3 class="m-demo-section-title">水平步骤条</h3>
  <div class="mp-card">
    <StepsPreview kind="horizontal" :current="current" /><button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--block next-step"
      @click="current = (current + 1) % 3"
    >
      {{ current === 2 ? '重新开始' : '下一步' }}
    </button>
  </div>
  <h3 class="m-demo-section-title">垂直步骤条</h3>
  <div class="mp-card"><StepsPreview kind="vertical" /></div>
</template>
<style scoped>
.next-step {
  margin-top: 24px;
}
</style>
