<script setup lang="ts">
import { ref } from "vue";

const names = [
  "fade",
  "fade-up",
  "fade-down",
  "zoom",
  "dialog-bounce",
  "slide-up",
  "slide-down",
  "slide-left",
  "slide-right",
] as const;
const name = ref<(typeof names)[number]>("fade-up");
const visible = ref(true);
</script>

<template>
  <h3 class="mp-sec">过渡动画</h3>
  <div class="transition-grid">
    <button
      v-for="item in names"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm demo-transition-btn"
      :class="item === name ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="item === name"
      @click="name = item"
    >
      {{ item }}
    </button>
  </div>
  <div class="transition-stage">
    <Transition :name="`demo-${name}`">
      <div v-if="visible" :key="name" class="mp-card transition-card">
        {{ name }}
      </div>
    </Transition>
  </div>
  <button
    class="mp-btn mp-btn--primary mp-btn--block"
    type="button"
    :aria-pressed="visible"
    @click="visible = !visible"
  >
    {{ visible ? "隐藏内容" : "显示内容" }}
  </button>
</template>

<style scoped>
.transition-stage {
  display: grid;
  place-items: center;
  height: 180px;
  overflow: hidden;
  margin-block: 14px;
  border-radius: 12px;
  background: var(--m-fill-color-1);
}
.transition-card {
  width: 160px;
  text-align: center;
  color: var(--m-primary-color);
  font-weight: 600;
}
[class*="demo-"][class*="-active"] {
  transition:
    opacity 240ms var(--m-motion-ease-out),
    transform 240ms var(--m-motion-ease-out);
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
.demo-dialog-bounce-enter-from {
  opacity: 0;
  transform: scale(0.88);
}
.demo-dialog-bounce-enter-active {
  transition-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
}
.demo-dialog-bounce-leave-to {
  opacity: 0;
  transform: scale(0.92);
}
.demo-slide-up-enter-from,
.demo-slide-up-leave-to {
  opacity: 0;
  transform: translateY(100%);
}
.transition-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.transition-grid .demo-transition-btn {
  width: 100%;
  min-width: 0;
  height: 30px;
  padding: 0 6px;
  font-size: 11px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.demo-fade-down-enter-from,
.demo-fade-down-leave-to {
  opacity: 0;
  transform: translateY(-16px);
}
.demo-slide-down-enter-from,
.demo-slide-down-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}
.demo-slide-left-enter-from,
.demo-slide-left-leave-to {
  opacity: 0;
  transform: translateX(-100%);
}
.demo-slide-right-enter-from,
.demo-slide-right-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
