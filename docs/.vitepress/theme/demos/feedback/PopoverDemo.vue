<script setup lang="ts">
import PopoverPreview from './PopoverPreview.vue';
</script>
<template>
  <h3 class="m-demo-section-title">基础气泡与深浅主题</h3>
  <div class="mp-card">
    <PopoverPreview
      placement="top"
      trigger-text="深色顶部气泡"
      content="这是一条气泡提示"
    /><PopoverPreview
      kind="light"
      placement="bottom"
      trigger-text="浅色底部气泡"
      content="这是一条气泡提示"
    />
  </div>
</template>
