<script setup lang="ts">
import { ref } from 'vue';
const boxRef = ref<HTMLElement | null>(null);
const showBtn = ref(false);

const onScroll = () => {
  showBtn.value = (boxRef.value?.scrollTop || 0) > 100;
};

const scrollToTop = () => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  boxRef.value?.scrollTo({
    top: 0,
    behavior: reducedMotion ? 'instant' : 'smooth',
  });
};
</script>

<template>
  <div class="mp-sec">向下滚动列表体验浮现</div>
  <div
    style="
      position: relative;
      height: 320px;
      border-radius: 12px;
      border: 1px solid var(--m-border-level-1-color);
      overflow: hidden;
      background: var(--m-bg-color-container);
    "
  >
    <div
      ref="boxRef"
      role="region"
      aria-label="可滚动示例列表"
      tabindex="0"
      style="height: 100%; overflow-y: auto; overscroll-behavior: contain; padding: 10px"
      @scroll="onScroll"
    >
      <div
        v-for="i in 16"
        :key="i"
        style="
          padding: 10px;
          margin-bottom: 8px;
          border-radius: 8px;
          background: var(--m-bg-color-secondarycontainer);
          font-size: 12px;
        "
      >
        列表内容项 #{{ i }}
      </div>
    </div>
    <button
      v-show="showBtn"
      type="button"
      aria-label="回到顶部"
      style="
        position: absolute;
        right: 12px;
        bottom: 12px;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        background: var(--m-primary-color);
        color: #fff;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 6px 16px rgba(37, 99, 235, 0.4);
        cursor: pointer;
      "
      @click="scrollToTop"
    >
      <span class="m-icon-glyph m-icon-arrow-up" aria-hidden="true" />
    </button>
  </div>
</template>
