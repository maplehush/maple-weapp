<script setup lang="ts">
import { inject, nextTick, onMounted, onUnmounted, ref, watch } from "vue";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey);
const viewportPadding = ref(0);
const offset = ref(8),
  disabled = ref(false),
  fixed = ref(false),
  sentinel = ref<HTMLElement>();
let observer: IntersectionObserver | undefined;
let version = 0;
let alive = true;
async function observe() {
  const current = ++version;
  observer?.disconnect();
  fixed.value = false;
  if (disabled.value) return;
  await nextTick();
  if (!alive || current !== version) return;
  const root = screen?.value?.querySelector<HTMLElement>(".mp-body");
  if (!root || !sentinel.value) return;
  viewportPadding.value = parseFloat(getComputedStyle(root).paddingTop) || 0;
  observer = new IntersectionObserver(
    (entries) => {
      if (!alive || current !== version) return;
      const entry = entries[0];
      fixed.value =
        entry.intersectionRatio === 0 &&
        entry.boundingClientRect.top <=
          root.getBoundingClientRect().top + offset.value;
    },
    { root, rootMargin: `-${offset.value}px 0px 0px 0px`, threshold: [0, 1] },
  );
  observer.observe(sentinel.value);
}
onMounted(observe);
watch([offset, disabled], observe);
onUnmounted(() => {
  alive = false;
  version++;
  observer?.disconnect();
});
</script>
<template>
  <h3 class="mp-sec">原生 CSS 吸顶</h3>
  <label class="mp-cell"
    ><span>禁用吸顶</span><input v-model="disabled" type="checkbox" /></label
  ><label class="mp-cell"
    >offset-top：{{ offset }}px<input
      v-model.number="offset"
      type="range"
      min="0"
      max="40"
  /></label>
  <div ref="sentinel" class="sticky-sentinel" />
  <div
    class="sticky-banner"
    :style="{
      position: disabled ? 'static' : 'sticky',
      top: disabled ? 'auto' : `${offset - viewportPadding}px`,
    }"
    role="status"
  >
    {{ fixed ? "已吸顶" : "继续上滑" }} · {{ offset }}px
  </div>
  <div v-for="i in 24" :key="i" class="sticky-row">长列表内容 #{{ i }}</div>
</template>
<style scoped>
.sticky-sentinel {
  height: 1px;
  margin-bottom: -1px;
}
.sticky-banner {
  z-index: 5;
  padding: 16px;
  background: var(--m-primary-color);
  color: white;
  border-radius: 8px;
  font-size: 13px;
}
.sticky-row {
  padding: 26px 12px;
  border-bottom: 1px solid var(--m-border-color);
  background: var(--m-bg-container);
  font-size: 13px;
}
</style>
