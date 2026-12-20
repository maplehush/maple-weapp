<script setup lang="ts">
import { ref, inject, onMounted, onBeforeUnmount, nextTick } from "vue";
import { demoToastKey } from "../context";
const toast = inject(demoToastKey),
  stage = ref<HTMLElement>(),
  button = ref<HTMLButtonElement>();
const draggable = ref(true),
  magnetic = ref(true),
  pill = ref(false),
  expanded = ref(false),
  theme = ref("primary"),
  side = ref("right");
const x = ref(240),
  y = ref(220),
  moving = ref(false),
  position = ref("拖动按钮查看坐标");
let pointer:
  | {
      id: number;
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      moved: boolean;
    }
  | undefined;
let observer: ResizeObserver | undefined,
  suppress = false;
function bounds() {
  return {
    maxX: Math.max(
      16,
      (stage.value?.clientWidth || 320) -
        (button.value?.offsetWidth || 52) -
        16,
    ),
    maxY: Math.max(16, (stage.value?.clientHeight || 360) - 68),
  };
}
function fit() {
  const b = bounds();
  x.value =
    side.value === "right" ? b.maxX : Math.max(16, Math.min(b.maxX, x.value));
  y.value = Math.max(16, Math.min(b.maxY, y.value));
}
function start(e: PointerEvent) {
  suppress = false;
  if (!draggable.value) return;
  pointer = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    baseX: x.value,
    baseY: y.value,
    moved: false,
  };
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}
function move(e: PointerEvent) {
  if (!pointer || pointer.id !== e.pointerId) return;
  const dx = e.clientX - pointer.x,
    dy = e.clientY - pointer.y;
  if (!pointer.moved && Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
  pointer.moved = true;
  suppress = true;
  moving.value = true;
  const b = bounds();
  x.value = Math.max(16, Math.min(b.maxX, pointer.baseX + dx));
  y.value = Math.max(16, Math.min(b.maxY, pointer.baseY + dy));
  e.preventDefault();
}
function end(e: PointerEvent) {
  if (!pointer || pointer.id !== e.pointerId) return;
  const moved = pointer.moved;
  pointer = undefined;
  moving.value = false;
  if (!moved) return;
  const b = bounds();
  side.value = x.value <= (16 + b.maxX) / 2 ? "left" : "right";
  if (magnetic.value) x.value = side.value === "left" ? 16 : b.maxX;
  expanded.value = false;
  position.value = `${Math.round(x.value)}, ${Math.round(y.value)} · ${side.value}`;
}
function cancel() {
  if (pointer) {
    x.value = pointer.baseX;
    y.value = pointer.baseY;
    pointer = undefined;
    suppress = true;
  }
  moving.value = false;
}
function click() {
  if (suppress) {
    suppress = false;
    return;
  }
  expanded.value = !expanded.value;
}
async function resize() {
  await nextTick();
  cancel();
  fit();
}
onMounted(() => {
  fit();
  observer = new ResizeObserver(fit);
  if (stage.value) observer.observe(stage.value);
});
onBeforeUnmount(() => observer?.disconnect());
</script>
<template>
  <h3 class="mp-sec">拖拽、贴边与菜单</h3>
  <label class="mp-cell"
    >允许拖动<input v-model="draggable" type="checkbox" @change="cancel"
  /></label>
  <label class="mp-cell"
    >贴边吸附<input v-model="magnetic" type="checkbox"
  /></label>
  <label class="mp-cell"
    >胶囊按钮<input v-model="pill" type="checkbox" @change="resize"
  /></label>
  <label class="mp-cell"
    >配色<select v-model="theme">
      <option>primary</option>
      <option>default</option>
      <option>dark</option>
    </select></label
  >
  <div ref="stage" class="fab-stage">
    <span>在此区域拖动悬浮按钮</span>
    <div
      class="fab-position"
      :class="[side, { moving }]"
      :style="{ transform: `translate3d(${x}px,${y}px,0)` }"
    >
      <div v-if="expanded" class="fab-actions">
        <button
          @click="
            expanded = false;
            toast?.('新建');
          "
        >
          新建 ＋</button
        ><button
          @click="
            expanded = false;
            toast?.('收藏');
          "
        >
          收藏 ♡</button
        ><button disabled>不可用 ×</button>
      </div>
      <button
        ref="button"
        class="fab-main"
        :class="[theme, { pill }]"
        aria-label="悬浮操作"
        :aria-expanded="expanded"
        :style="{ touchAction: draggable ? 'none' : 'auto' }"
        @pointerdown="start"
        @pointermove="move"
        @pointerup="end"
        @pointercancel="cancel"
        @click="click"
      >
        <span :class="{ rotated: expanded }">＋</span
        ><span v-if="pill">新建作品</span>
      </button>
    </div>
  </div>
  <p class="mp-desc" role="status">{{ position }}</p>
</template>
<style scoped>
.fab-stage {
  height: 360px;
  position: relative;
  overflow: hidden;
  background: var(--m-bg-page);
  border: 1px dashed var(--m-border-color);
  border-radius: 12px;
  margin: 12px;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.fab-stage > span {
  display: block;
  padding: 12px;
}
.fab-position {
  position: absolute;
  left: 0;
  top: 0;
  transition: transform 0.26s cubic-bezier(0.22, 1, 0.36, 1);
}
.fab-position.moving {
  transition: none;
}
.fab-main {
  width: 52px;
  height: 52px;
  display: flex;
  gap: 5px;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: var(--m-primary-color);
  color: white;
  box-shadow: 0 6px 16px #0003;
  cursor: grab;
}
.fab-main > span:first-child {
  font-size: 28px;
  transition: transform 0.22s;
}
.fab-main .rotated {
  transform: rotate(45deg);
}
.fab-main.pill {
  width: auto;
  padding: 0 16px;
  border-radius: 99px;
  white-space: nowrap;
}
.fab-main.default {
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  border: 1px solid var(--m-border-color);
}
.fab-main.dark {
  background: #1d2129;
}
.fab-actions {
  position: absolute;
  bottom: calc(100% + 10px);
  right: 0;
  display: flex;
  align-items: flex-end;
  flex-direction: column;
  gap: 9px;
}
.left .fab-actions {
  left: 0;
  right: auto;
  align-items: flex-start;
}
.fab-actions button {
  white-space: nowrap;
  padding: 8px 12px;
  border-radius: 8px;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  box-shadow: 0 3px 9px #0002;
}
.fab-actions button:disabled {
  opacity: 0.4;
}
</style>
