<script setup lang="ts">
import { withBase } from 'vitepress';
import { onMounted, ref } from 'vue';

const picture = withBase('/logo.svg');
const brokenSrc = 'data:image/png;base64,AA==';
const simulateError = ref(false);
const state = ref<'loading' | 'loaded' | 'error'>('loading');
const image = ref<HTMLImageElement>();

onMounted(() => {
  if (image.value?.complete) state.value = image.value.naturalWidth ? 'loaded' : 'error';
});

function switchSource() {
  state.value = 'loading';
  simulateError.value = !simulateError.value;
}
</script>

<template>
  <h3 class="mp-sec">圆角展示与加载失败兜底</h3>
  <div class="image-preview">
    <img
      v-if="state !== 'error'"
      :key="Number(simulateError)"
      ref="image"
      :src="simulateError ? brokenSrc : picture"
      :class="{ loaded: state === 'loaded' }"
      alt="Maple 枫叶"
      @load="state = 'loaded'"
      @error="state = 'error'"
    />
    <div v-if="state !== 'loaded'" class="image-status" role="status">
      <span class="m-icon-glyph m-icon-image" aria-hidden="true" />
      {{ state === 'error' ? '图片加载失败' : '图片加载中' }}
    </div>
  </div>
  <button type="button" class="mp-btn mp-btn--default mp-btn--sm" @click="switchSource">
    {{ simulateError ? '重试加载' : '模拟加载失败' }}
  </button>
</template>

<style scoped>
.image-preview {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  height: 136px;
  margin-bottom: 10px;
  overflow: hidden;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 10px;
  background: var(--m-bg-color-secondarycontainer);
}
.image-preview img {
  width: 84px;
  height: 84px;
  border-radius: 10px;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.image-preview img.loaded {
  opacity: 1;
}
.image-status {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  place-content: center;
  align-items: center;
  gap: 5px;
  color: var(--m-text-color-secondary);
  font-size: 12px;
}
.image-status .m-icon-glyph {
  font-size: 22px;
}
</style>
