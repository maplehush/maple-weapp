<script setup lang="ts">
import { nextTick, onUnmounted, ref } from "vue";
const offsets = ref([0, 0, 0]),
  disabled = ref(false),
  confirmation = ref(false),
  deleted = ref(false),
  message = ref(""),
  dragging = ref(-1);
let gesture: {
    index: number;
    x: number;
    y: number;
    start: number;
    direction: string;
    pointer: number;
    el: HTMLElement;
    left: number;
    right: number;
  } | null = null,
  suppressUntil = 0;
function start(e: PointerEvent, index: number) {
  if (disabled.value || index === 2 || gesture) return;
  const wrapper = e.currentTarget as HTMLElement;
  gesture = {
    index,
    x: e.clientX,
    y: e.clientY,
    start: offsets.value[index],
    direction: "",
    pointer: e.pointerId,
    el: wrapper,
    left: wrapper.querySelector<HTMLElement>(".swipe-left")?.offsetWidth || 0,
    right: wrapper.querySelector<HTMLElement>(".swipe-right")?.offsetWidth || 0,
  };
}
function move(e: PointerEvent) {
  if (!gesture || gesture.pointer !== e.pointerId) return;
  const g = gesture,
    dx = e.clientX - g.x,
    dy = e.clientY - g.y;
  if (!g.direction) {
    if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
    g.direction = Math.abs(dx) > Math.abs(dy) ? "horizontal" : "vertical";
  }
  if (g.direction !== "horizontal") return;
  if (!g.el.hasPointerCapture(e.pointerId)) g.el.setPointerCapture(e.pointerId);
  dragging.value = g.index;
  offsets.value[g.index] = Math.max(-g.right, Math.min(g.left, g.start + dx));
  e.preventDefault();
}
function finish(e: PointerEvent, cancel = false) {
  if (!gesture) return;
  if (!cancel) move(e);
  const g = gesture;
  if (cancel) offsets.value[g.index] = g.start;
  else if (g.direction === "horizontal") {
    const offset = offsets.value[g.index];
    offsets.value[g.index] =
      offset > g.left * 0.35 ? g.left : -offset > g.right * 0.35 ? -g.right : 0;
  }
  if (g.direction === "horizontal") suppressUntil = Date.now() + 350;
  gesture = null;
  dragging.value = -1;
  if (g.el.hasPointerCapture(g.pointer)) g.el.releasePointerCapture(g.pointer);
}
function click(index: number, position: string) {
  if (index === 2 || disabled.value || Date.now() < suppressUntil) return;
  if (index === 1 && position === "right") {
    confirmation.value = true;
    return;
  }
  if (position !== "cell" || offsets.value[index] === 0)
    message.value =
      position === "left"
        ? "已收藏"
        : position === "right"
          ? "已删除"
          : "点击主体";
  offsets.value[index] = 0;
}
function disable() {
  dragging.value = -1;
  if (gesture) {
    offsets.value[gesture.index] = 0;
    gesture = null;
  }
  offsets.value = [0, 0, 0];
}
async function confirm() {
  deleted.value = true;
  confirmation.value = false;
  offsets.value[1] = 0;
  message.value = "已删除";
  await nextTick();
}
onUnmounted(() => {
  gesture = null;
});
</script>
<template>
  <label class="mp-cell"
    ><span>禁用交互</span
    ><input v-model="disabled" type="checkbox" @change="disable"
  /></label>
  <template
    v-for="(title, index) in ['右滑收藏 / 左滑删除', '异步确认删除', '禁用态']"
    :key="title"
    ><h3 class="mp-sec">{{ title }}</h3>
    <p v-if="index === 1 && deleted" class="swipe-deleted">已删除</p>
    <div
      v-else
      class="swipe-cell"
      :class="{ disabled: disabled || index === 2 }"
    >
      <div
        class="swipe-wrapper"
        :class="{ dragging: dragging === index }"
        :style="{ transform: `translate3d(${offsets[index]}px,0,0)` }"
        @pointerdown="(e) => start(e, index)"
        @pointermove="move"
        @pointerup="(e) => finish(e)"
        @pointercancel="(e) => finish(e, true)"
      >
        <button
          v-if="index === 0"
          class="swipe-left"
          type="button"
          :disabled="disabled"
          @click="click(index, 'left')"
        >
          收藏</button
        ><button
          class="swipe-body"
          type="button"
          :disabled="disabled || index === 2"
          @click="click(index, 'cell')"
        >
          {{
            index === 0
              ? "左右滑动此行"
              : index === 1
                ? "左滑后点击删除"
                : "禁用手势与操作"
          }}</button
        ><button
          class="swipe-right"
          type="button"
          :disabled="disabled || index === 2"
          @click="click(index, 'right')"
        >
          删除
        </button>
      </div>
    </div></template
  >
  <p class="swipe-result">{{ message }}</p>
  <div
    v-if="confirmation"
    class="swipe-confirm"
    @keydown.esc="confirmation = false"
  >
    <section role="alertdialog" aria-label="确认删除" aria-modal="true">
      <strong>确认删除</strong>
      <p>删除后不可恢复，是否继续？</p>
      <div class="mp-wrap-row">
        <button
          type="button"
          class="mp-btn mp-btn--default"
          @click="confirmation = false"
        >
          取消</button
        ><button type="button" class="mp-btn mp-btn--primary" @click="confirm">
          确认删除
        </button>
      </div>
    </section>
  </div>
</template>
<style scoped>
.swipe-cell {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  width: 100%;
  touch-action: pan-y;
  user-select: none;
}
.swipe-wrapper {
  position: relative;
  width: 100%;
  transition: transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
}
.swipe-wrapper.dragging {
  transition: none;
}
.swipe-body {
  position: relative;
  z-index: 1;
  width: 100%;
  padding: 18px 12px;
  text-align: left;
  background: var(--m-bg-container);
  font-size: 13px;
}
.swipe-left,
.swipe-right {
  position: absolute;
  top: 0;
  bottom: 0;
  padding: 0 20px;
  color: white;
  background: var(--m-danger-color);
  font-size: 13px;
  white-space: nowrap;
}
.swipe-left {
  left: 0;
  transform: translateX(-100%);
  background: var(--m-primary-color);
}
.swipe-right {
  right: 0;
  transform: translateX(100%);
}
.disabled {
  opacity: 0.6;
}
.swipe-result,
.swipe-deleted {
  font-size: 12px;
  margin-top: 20px;
  color: var(--m-text-secondary);
}
.swipe-confirm {
  position: absolute;
  inset: 0;
  z-index: 60;
  background: var(--m-bg-overlay);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.swipe-confirm section {
  padding: 24px;
  background: var(--m-bg-container);
  border-radius: 12px;
  font-size: 14px;
}
.swipe-confirm p {
  margin: 16px 0;
}
</style>
