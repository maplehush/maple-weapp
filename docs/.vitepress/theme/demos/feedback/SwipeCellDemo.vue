<script setup lang="ts">
import { ref, inject, onBeforeUnmount } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey),
  offset = ref(0),
  dragging = ref(false),
  deleted = ref(false);
let gesture:
  | {
      x: number;
      y: number;
      start: number;
      direction: string;
      pointer: number;
      el: HTMLElement;
    }
  | undefined;
let suppressUntil = 0;
function start(e: PointerEvent) {
  if (e.button !== 0 || (e.target as HTMLElement).closest('.swipe-actions')) return;
  gesture = {
    x: e.clientX,
    y: e.clientY,
    start: offset.value,
    direction: '',
    pointer: e.pointerId,
    el: e.currentTarget as HTMLElement,
  };
}
function move(e: PointerEvent) {
  if (!gesture || e.pointerId !== gesture.pointer) return;
  const dx = e.clientX - gesture.x,
    dy = e.clientY - gesture.y;
  if (!gesture.direction) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 6) return;
    gesture.direction = Math.abs(dx) > Math.abs(dy) ? 'horizontal' : 'vertical';
  }
  if (gesture.direction !== 'horizontal') return;
  gesture.el.setPointerCapture(e.pointerId);
  dragging.value = true;
  offset.value = Math.max(-160, Math.min(0, gesture.start + dx));
  e.preventDefault();
}
function finish(e: PointerEvent, cancel = false) {
  if (!gesture) return;
  const current = gesture;
  if (cancel) offset.value = current.start;
  else if (current.direction === 'horizontal')
    offset.value = offset.value < -56 ? -160 : 0;
  if (current.direction === 'horizontal') suppressUntil = Date.now() + 350;
  if (current.el.hasPointerCapture(current.pointer))
    current.el.releasePointerCapture(current.pointer);
  gesture = undefined;
  dragging.value = false;
}
function toggle() {
  if (Date.now() < suppressUntil) return;
  offset.value = offset.value ? 0 : -160;
}
function favorite() {
  if (Date.now() < suppressUntil) return;
  offset.value = 0;
  toast?.('已收藏', 'success');
}
function remove() {
  if (Date.now() < suppressUntil) return;
  offset.value = 0;
  deleted.value = true;
  toast?.('已删除（演示）');
}
function reset() {
  offset.value = 0;
  deleted.value = false;
}
onBeforeUnmount(() => {
  gesture = undefined;
});
</script>
<template>
  <h3 class="m-demo-section-title">左滑删除与收藏</h3>
  <div v-if="!deleted" class="swipe-cell">
    <div
      class="swipe-wrapper"
      :class="{ dragging }"
      :style="{ transform: `translateX(${offset}px)` }"
      @pointerdown="start"
      @pointermove="move"
      @pointerup="finish"
      @pointercancel="finish($event, true)"
    >
      <button
        type="button"
        class="swipe-body"
        aria-label="展开或收起快捷操作"
        :aria-expanded="offset < 0"
        @click="toggle"
      >
        <span>左滑查看快捷操作</span><small>向左滑动</small>
      </button>
      <div class="swipe-actions">
        <button type="button" class="favorite" @click="favorite">收藏</button
        ><button type="button" class="delete" @click="remove">删除</button>
      </div>
    </div>
  </div>
  <div v-else class="mp-card">
    <p role="status">该示例条目已删除</p>
    <button type="button" class="reset" @click="reset">重置</button>
  </div>
  <p class="swipe-hint">向左拖动，或点击列表项展开操作。</p>
</template>
<style scoped>
.swipe-cell {
  overflow: hidden;
  position: relative;
  border-radius: 12px;
  touch-action: pan-y;
  user-select: none;
}
.swipe-wrapper {
  position: relative;
  width: 100%;
  transition: transform 220ms var(--m-motion-ease-out);
}
.swipe-wrapper.dragging {
  transition: none;
}
.swipe-body {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  min-height: 58px;
  padding: 18px 12px;
  background: var(--m-bg-container);
  font-size: 12px;
  text-align: left;
}
.swipe-body small {
  font-size: 10px;
  color: var(--m-text-secondary);
  flex: none;
}
.swipe-actions {
  position: absolute;
  left: 100%;
  top: 0;
  bottom: 0;
  display: flex;
  width: 160px;
}
.swipe-actions button {
  width: 80px;
  height: 100%;
  color: #fff;
  font-size: 13px;
}
.favorite {
  background: var(--m-primary-color);
}
.delete {
  background: var(--m-danger-color);
}
.swipe-hint,
.mp-card p {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin-top: 14px;
}
.reset {
  font-size: 12px;
  color: var(--m-primary-color);
  margin-top: 10px;
}
</style>
