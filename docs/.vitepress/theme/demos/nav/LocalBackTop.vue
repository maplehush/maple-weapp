<script setup lang="ts">
import { ref } from 'vue';
defineProps<{ pill?: boolean }>();
const box = ref<HTMLElement>(),
  top = ref(0);
</script>
<template>
  <div class="bt-box">
    <div
      ref="box"
      class="bt-list"
      tabindex="0"
      aria-label="局部回顶列表"
      @scroll="top = box?.scrollTop || 0"
    >
      <div v-for="n in 25" :key="n" class="mp-cell">列表项目 {{ n }}</div>
    </div>
    <button
      v-if="top >= 200"
      type="button"
      class="bt-action"
      :class="{ pill }"
      aria-label="回到顶部"
      @click="box?.scrollTo({ top: 0, behavior: 'smooth' })"
    >
      <span class="m-icon-glyph m-icon-arrow-up" aria-hidden="true" /><span>顶部</span>
    </button>
  </div>
</template>
<style scoped>
.bt-box {
  position: relative;
}
.bt-list {
  height: 240px;
  overflow: auto;
  overscroll-behavior: contain;
  border-radius: 9px;
}
.bt-action {
  position: absolute;
  right: 12px;
  bottom: 12px;
  border-radius: 50%;
  width: 42px;
  height: 42px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 2px;
  font-size: 10px;
  background: var(--m-primary-color);
  color: #fff;
  box-shadow: 0 2px 12px #0002;
}
.bt-action.pill {
  width: auto;
  padding: 0 16px;
  border-radius: 99px;
  background: var(--m-primary-color);
  color: #fff;
}
</style>
