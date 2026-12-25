<script setup lang="ts">
import PagingFeedPreview from './PagingFeedPreview.vue';
</script>
<template>
  <h3 class="m-demo-section-title">下拉刷新与上拉分页（默认）</h3>
  <PagingFeedPreview />
  <h3 class="m-demo-section-title">仅开启下拉刷新</h3>
  <PagingFeedPreview refresh-only />
</template>
