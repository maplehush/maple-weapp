<script setup lang="ts">
import { ref } from 'vue';
const presets = [
  { name: 'fade', label: 'Fade' },
  { name: 'fade-up', label: 'FadeUp' },
  { name: 'zoom', label: 'Zoom' },
  { name: 'slide-up', label: 'SlideUp' },
];
const name = ref('fade-up'),
  sequence = ref(0);
function play(animation: string) {
  name.value = animation;
  sequence.value++;
}
</script>
<template>
  <h3 class="m-demo-section-title">预设动画</h3>
  <div class="mp-card">
    <div class="transition-grid">
      <button
        v-for="item in presets"
        :key="item.name"
        type="button"
        class="mp-btn mp-btn--sm"
        :class="name === item.name ? 'mp-btn--primary' : 'mp-btn--default'"
        :aria-pressed="name === item.name"
        @click="play(item.name)"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="transition-stage">
      <Transition :name="'demo-' + name" mode="out-in" appear
        ><div :key="sequence" class="transition-card">
          平滑过渡内容<span>{{ name }}</span>
        </div></Transition
      >
    </div>
  </div>
</template>
<style scoped>
.transition-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.transition-grid button {
  width: 100%;
}
.transition-stage {
  display: grid;
  place-items: center;
  height: 180px;
  overflow: hidden;
  margin-top: 16px;
  border-radius: 12px;
  background: var(--m-fill-color-1);
}
.transition-card {
  width: 160px;
  padding: 24px 8px;
  text-align: center;
  border-radius: 10px;
  background: var(--m-bg-container);
  color: var(--m-primary-color);
  font-size: 14px;
}
.transition-card span {
  display: block;
  margin-top: 8px;
  font-size: 12px;
}
[class*='demo-'][class*='-active'] {
  transition:
    opacity 260ms var(--m-motion-ease-out),
    transform 260ms var(--m-motion-ease-out);
}
.demo-fade-enter-from,
.demo-fade-leave-to {
  opacity: 0;
}
.demo-fade-up-enter-from,
.demo-fade-up-leave-to {
  opacity: 0;
  transform: translateY(16px);
}
.demo-zoom-enter-from,
.demo-zoom-leave-to {
  opacity: 0;
  transform: scale(0.85);
}
.demo-slide-up-enter-from,
.demo-slide-up-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
</style>
