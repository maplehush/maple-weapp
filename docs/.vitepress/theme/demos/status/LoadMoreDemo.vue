<script setup lang="ts">
import { inject } from 'vue';
import LoadMorePreview from './LoadMorePreview.vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">三种加载状态</h3>
  <div class="mp-card">
    <LoadMorePreview status="loading" /><LoadMorePreview
      status="no-more"
    /><LoadMorePreview status="error" @action="toast?.('已触发重试')" />
  </div>
</template>
