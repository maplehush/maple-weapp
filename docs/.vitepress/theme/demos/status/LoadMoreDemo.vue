<script setup lang="ts">
import { ref } from "vue";
import LoadMorePreview from "./LoadMorePreview.vue";
const status = ref("idle");
const states = [
  { value: "idle", label: "空闲" },
  { value: "loading", label: "加载中" },
  { value: "no-more", label: "无更多" },
  { value: "error", label: "加载失败" },
];
</script>
<template>
  <h3 class="mp-sec">列表语境预览</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in states"
      :key="item.value"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="status === item.value ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="status === item.value"
      @click="status = item.value"
    >
      {{ item.label }}
    </button>
  </div>
  <div class="mp-card lm-preview">
    <div class="lm-row">列表内容 #1</div>
    <div class="lm-row">列表内容 #2</div>
    <LoadMorePreview :status="status" @action="status = 'loading'" />
  </div>
  <h3 class="mp-sec">四态静态一览</h3>
  <div class="mp-card">
    <LoadMorePreview
      v-for="item in states"
      :key="item.value"
      :status="item.value"
    />
  </div>
</template>
<style scoped>
.lm-preview {
  margin-top: 12px;
}
.lm-row {
  margin: 10px 0;
  padding: 12px;
  background: var(--m-fill-color-1);
  color: var(--m-text-secondary);
  font-size: 13px;
}
</style>
