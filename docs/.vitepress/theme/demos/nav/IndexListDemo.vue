<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
const groups = [
  { index: 'A', items: [{ label: '阿坝' }, { label: '安庆' }, { label: '安顺' }] },
  { index: 'B', items: [{ label: '北京' }, { label: '保定' }, { label: '包头' }] },
  { index: 'C', items: [{ label: '成都' }, { label: '长沙' }, { label: '重庆' }] },
  { index: 'H', items: [{ label: '杭州' }, { label: '合肥' }, { label: '海口' }] },
  { index: 'S', items: [{ label: '上海' }, { label: '苏州' }, { label: '深圳' }] },
];

const sticky = ref(true),
  tail = ref(0);
const active = ref('A'),
  tip = ref(false),
  scroll = ref<HTMLElement>();
let timer: ReturnType<typeof setTimeout> | undefined;
let dragging = false;
function select(index: string) {
  if (active.value === index && tip.value) return;
  clearTimeout(timer);
  active.value = index;
  tip.value = true;
  const target = scroll.value?.querySelector<HTMLElement>(`[data-anchor="${index}"]`);
  if (target && scroll.value)
    scroll.value.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
}
function end() {
  dragging = false;
  clearTimeout(timer);
  timer = setTimeout(() => (tip.value = false), 420);
}
function down(e: PointerEvent) {
  dragging = true;
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  move(e);
}
function move(e: PointerEvent) {
  if (!dragging) return;
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
  const i = Math.max(
    0,
    Math.min(
      groups.length - 1,
      Math.floor(((e.clientY - rect.top) / rect.height) * groups.length),
    ),
  );
  if (groups[i].index !== active.value || !tip.value) select(groups[i].index);
}
function sync() {
  if (!scroll.value || dragging) return;
  const nodes = [...scroll.value.querySelectorAll<HTMLElement>('[data-anchor]')];
  const node = nodes.filter((el) => el.offsetTop <= scroll.value!.scrollTop + 1).pop();
  if (node) active.value = node.dataset.anchor!;
}
let observer: ResizeObserver | undefined;
function measure() {
  const el = scroll.value,
    last = el?.querySelector<HTMLElement>('section:last-of-type');
  if (el && last) tail.value = Math.max(0, el.clientHeight - last.offsetHeight);
}
onMounted(() => {
  measure();
  observer = new ResizeObserver(measure);
  if (scroll.value) observer.observe(scroll.value);
});
onUnmounted(() => {
  clearTimeout(timer);
  observer?.disconnect();
});
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>

  <div class="m-index-list" style="height: 320px">
    <div v-if="sticky" class="m-index-list__sticky" aria-live="polite">
      {{ active }}
    </div>
    <div ref="scroll" class="m-index-list__scroll city-scroll" @scroll="sync">
      <section v-for="group in groups" :key="group.index" :data-anchor="group.index">
        <h4 class="m-index-list-anchor">
          {{ group.index }}
        </h4>
        <p v-for="city in group.items" :key="city.label" class="city-row">
          {{ city.label }}
        </p>
      </section>
      <div :style="{ height: tail + 'px' }" />
    </div>
    <div
      class="m-index-list__sidebar"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="end"
      @pointercancel="end"
    >
      <button
        v-for="group in groups"
        :key="group.index"
        type="button"
        class="m-index-list__item"
        :class="{ 'm-index-list__item--active': active === group.index }"
        :aria-label="`定位 ${group.index}`"
        @click="
          select(group.index);
          end();
        "
      >
        {{ group.index }}
      </button>
    </div>
    <div v-if="tip" class="m-index-list__tip" role="status">{{ active }}</div>
  </div>
</template>
<style scoped lang="scss">
.m-index-list {
  position: relative;
  width: 100%;
  overflow: hidden;

  &__scroll {
    width: 100%;
    height: 100%;
  }

  &__sidebar {
    position: absolute;
    right: 5px;
    top: 50%;
    transform: translateY(-50%);
    z-index: 20;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 2px;
    border-radius: 499.5px;
    background-color: var(--m-bg-glass);
    backdrop-filter: blur(10px);
  }

  &__item {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 10px;
    font-weight: 600;
    color: var(--m-text-secondary);
    transition: all 120ms ease;

    &--active {
      background-color: var(--m-primary-color);
      color: #ffffff;
    }
  }

  &__tip {
    position: absolute;
    left: 50%;
    top: 50%;
    transform: translate(-50%, -50%);
    z-index: 30;
    width: 60px;
    height: 60px;
    border-radius: 14px;
    background-color: rgb(20 22 26 / 82%);
    backdrop-filter: blur(12px);
    color: #ffffff;
    font-size: 26px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    pointer-events: none;
  }
}

.m-index-list-anchor {
  padding: 6px 16px;
  font-size: 12px;
  font-weight: 700;
  color: var(--m-text-secondary);
  background-color: var(
    --m-index-list-anchor-bg,
    var(--m-bg-color-secondarycontainer, #f3f4f6)
  );
  box-sizing: border-box;

  &--sticky {
    position: sticky;
    top: 0;
    z-index: 10;
  }
}

.city-scroll {
  overflow: auto;
  position: relative;
  overscroll-behavior: contain;
}
.city-row {
  padding: 14px 16px;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 13px;
  background: var(--m-bg-container);
}
.m-index-list__sidebar {
  touch-action: none;
  user-select: none;
}
</style>

<style scoped>
.m-index-list__sticky {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 32px;
  display: flex;
  align-items: center;
  padding: 0 16px;
  background-color: var(
    --m-index-list-sticky-bg,
    var(--m-bg-color-secondarycontainer, #f3f4f6)
  );
  color: var(--m-primary-color);
  font-size: 13px;
  font-weight: 700;
  z-index: 10;
  pointer-events: none;
}
.city-scroll {
  position: relative;
}
.m-index-list-anchor {
  position: static !important;
  line-height: 1;
}
</style>
