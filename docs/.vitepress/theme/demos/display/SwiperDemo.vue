<script setup lang="ts">
import { ref } from 'vue';

const slides = [
  { title: '京都秋日红枫', background: 'linear-gradient(135deg, #9a3412, #9f1239)' },
  { title: '川西雪山光影', background: 'linear-gradient(135deg, #1d4ed8, #0369a1)' },
  { title: '极简几何美学', background: 'linear-gradient(135deg, #312e81, #6d28d9)' },
];
const modes = ['dots-bar', 'dots', 'fraction'] as const;
const index = ref(0);
const mode = ref<(typeof modes)[number]>('dots-bar');
let touch: { x: number; y: number } | undefined;

function move(delta: number) {
  index.value = (index.value + delta + slides.length) % slides.length;
}

function rememberTouch(event: TouchEvent) {
  const firstTouch = event.touches.length === 1 ? event.touches[0] : undefined;
  touch = firstTouch ? { x: firstTouch.clientX, y: firstTouch.clientY } : undefined;
}

function finishTouch(event: TouchEvent) {
  const end = event.changedTouches[0];
  if (touch && end) {
    const dx = end.clientX - touch.x;
    const dy = end.clientY - touch.y;
    if (Math.abs(dx) >= 36 && Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? -1 : 1);
  }
  touch = undefined;
}
</script>

<template>
  <h3 class="mp-sec">指示器模式切换</h3>
  <div
    class="slide"
    :style="{ background: slides[index].background }"
    role="region"
    aria-label="轮播示例"
    @touchstart.passive="rememberTouch"
    @touchend.passive="finishTouch"
    @touchcancel="touch = undefined"
  >
    <div class="slide-arrows">
      <button type="button" class="slide-arrow" aria-label="上一张" @click="move(-1)">
        <span class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" />
      </button>
      <button type="button" class="slide-arrow" aria-label="下一张" @click="move(1)">
        <span class="m-icon-glyph m-icon-chevron-right" aria-hidden="true" />
      </button>
    </div>
    <div class="slide-footer">
      <strong aria-live="polite">{{ slides[index].title }}</strong>
      <span v-if="mode === 'fraction'" class="slide-fraction">{{ index + 1 }} / {{ slides.length }}</span>
      <div v-else class="slide-dots" :class="{ 'slide-dots--bar': mode === 'dots-bar' }">
        <button
          v-for="(item, i) in slides"
          :key="item.title"
          type="button"
          :aria-label="`第 ${i + 1} 张`"
          :aria-pressed="i === index"
          @click="index = i"
        />
      </div>
    </div>
  </div>
  <div class="mp-wrap-row mode-controls">
    <button
      v-for="item in modes"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="mode === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="mode === item"
      @click="mode = item"
    >
      {{ item }}
    </button>
  </div>
</template>

<style scoped>
.slide {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 148px;
  padding: 12px;
  border-radius: 12px;
  color: white;
  touch-action: pan-y;
}
.slide-arrows {
  display: flex;
  justify-content: flex-end;
  gap: 6px;
}
.slide-arrow {
  display: grid;
  place-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: rgb(0 0 0 / 28%);
}
.slide-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.slide-fraction {
  font-variant-numeric: tabular-nums;
  font-size: 12px;
}
.slide-dots {
  display: flex;
  align-items: center;
}
.slide-dots button {
  display: grid;
  place-content: center;
  min-width: 20px;
  min-height: 24px;
}
.slide-dots button::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 99px;
  background: rgb(255 255 255 / 45%);
  transition: width 0.2s;
}
.slide-dots button[aria-pressed='true']::before {
  background: white;
}
.slide-dots--bar button[aria-pressed='true']::before {
  width: 15px;
}
.mode-controls {
  margin-top: 10px;
}
.mode-controls button {
  flex: 1;
}
</style>
