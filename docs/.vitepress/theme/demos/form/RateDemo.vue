<script setup lang="ts">
import RatePreview from './RatePreview.vue';
</script>
<template>
  <h3 class="m-demo-section-title">基础评分与半星</h3>
  <div class="mp-card"><RatePreview kind="half" /></div>
  <h3 class="m-demo-section-title">只读与禁用</h3>
  <div class="mp-card"><RatePreview kind="readonly" /></div>
</template>
