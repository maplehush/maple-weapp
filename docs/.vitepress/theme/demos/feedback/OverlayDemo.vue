<script setup lang="ts">
import { ref } from 'vue';
import { useDemoOverlay } from './use-demo-overlay';
const visible = ref(false);
function close() {
  visible.value = false;
}
const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible, close);
</script>
<template>
  <h3 class="m-demo-section-title">基础遮罩层</h3>
  <button
    type="button"
    class="mp-btn mp-btn--primary mp-btn--block"
    @click="visible = true"
  >
    显示遮罩层</button
  ><Teleport v-if="screen" :to="screen"
    ><Transition name="overlay" @after-leave="afterLeave"
      ><div
        v-if="visible"
        ref="panel"
        class="overlay-mask"
        role="button"
        aria-label="关闭遮罩层"
        tabindex="0"
        @click="close"
        @keydown="onKeydown"
        @keydown.enter="close"
        @keydown.space.prevent="close"
        @wheel.prevent
        @touchmove.prevent /></Transition
  ></Teleport>
</template>
<style scoped>
.overlay-mask {
  position: absolute;
  inset: 0;
  z-index: 50;
  background: var(--m-bg-overlay);
}
.overlay-enter-active,
.overlay-leave-active {
  transition: opacity 240ms;
}
.overlay-enter-from,
.overlay-leave-to {
  opacity: 0;
}
</style>
