<script setup lang="ts">
import { ref } from 'vue';
const groups = [
  { title: '基础用法', items: ['推荐', '关注', '热门'] },
  {
    title: '横向滚动与禁用项',
    items: ['全部', '数码', '暂未开放', '家居', '运动', '旅行'],
  },
];
const active = ref([0, 0]);
function select(group: number, index: number, event: MouseEvent) {
  if (group === 1 && index === 2) return;
  active.value[group] = index;
  (event.currentTarget as HTMLElement).scrollIntoView({
    behavior: 'smooth',
    block: 'nearest',
    inline: 'center',
  });
}
</script>
<template>
  <section v-for="(group, g) in groups" :key="group.title">
    <h3 class="m-demo-section-title">{{ group.title }}</h3>
    <div class="mp-card tabs-card">
      <div class="tabs-viewport" role="tablist" :aria-label="group.title">
        <div
          class="tabs-track"
          :class="{ scroll: g === 1 }"
          :style="{ '--count': group.items.length, '--active': active[g] }"
        >
          <button
            v-for="(label, index) in group.items"
            :key="label"
            type="button"
            role="tab"
            :aria-selected="active[g] === index"
            :disabled="g === 1 && index === 2"
            @click="select(g, index, $event)"
          >
            {{ label }}</button><i class="tabs-line" aria-hidden="true" />
        </div>
      </div>
      <p role="status">当前标签：{{ group.items[active[g]] }}</p>
    </div>
  </section>
</template>
<style scoped>
.tabs-card {
  padding: 8px 12px 16px;
}
.tabs-viewport {
  overflow-x: auto;
  scrollbar-width: none;
}
.tabs-track {
  display: grid;
  grid-template-columns: repeat(var(--count), minmax(0, 1fr));
  position: relative;
}
.tabs-track.scroll {
  width: 480px;
  min-width: 100%;
}
.tabs-track button {
  padding: 14px 4px;
  font-size: 13px;
  color: var(--m-text-secondary);
}
.tabs-track button[aria-selected='true'] {
  color: var(--m-primary-color);
  font-weight: 600;
}
.tabs-track button:disabled {
  opacity: 0.35;
  cursor: not-allowed;
}
.tabs-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: calc(100% / var(--count));
  height: 3px;
  background: var(--m-primary-color);
  border-radius: 99px;
  transform: translateX(calc(var(--active) * 100%));
  transition: transform 240ms var(--m-motion-ease-out);
}
p {
  padding-top: 16px;
  font-size: 12px;
  color: var(--m-text-secondary);
}
</style>
