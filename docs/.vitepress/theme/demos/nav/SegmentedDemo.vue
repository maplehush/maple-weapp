<script setup lang="ts">
import { ref } from 'vue';
const groups = [
  { labels: ['云端展厅', '原生实验室'], size: 'md', primary: false },
  { labels: ['日视图', '周视图', '月视图'], size: 'md', primary: false },
  {
    labels: ['全部', '待处理', '进行中', '已完成'],
    size: 'md',
    primary: false,
  },
  { labels: ['全部', '待处理', '进行中', '已完成'], size: 'md', primary: true },
  { labels: ['选项 A', '选项 B', '选项 C'], size: 'sm', primary: false },
  { labels: ['选项 A', '选项 B', '选项 C'], size: 'md', primary: false },
  { labels: ['选项 A', '选项 B', '选项 C'], size: 'lg', primary: false },
];
const active = ref([0, 0, 0, 0, 0, 1, 2]);
function select(group: number, index: number) {
  active.value[group] = index;
  if (group === 2 || group === 3) {
    active.value[2] = index;
    active.value[3] = index;
  }
}
</script>
<template>
  <template v-for="(group, n) in groups" :key="n">
    <h3 v-if="[0, 2, 4].includes(n)" class="mp-sec">
      {{ n === 0 ? '两项与三项' : n === 2 ? '四项与主色滑块' : '尺寸阶梯' }}
    </h3>
    <div
      class="segment"
      :class="[group.size, { primary: group.primary }]"
      :style="{ '--segment-count': group.labels.length }"
      role="group"
      :aria-label="`分段示例 ${n + 1}`"
    >
      <div class="segment-track" aria-hidden="true">
        <div
          class="segment-slider"
          :style="{ transform: `translateX(${active[n] * 100}%)` }"
        />
      </div>
      <button
        v-for="(option, i) in group.labels"
        :key="option"
        type="button"
        :aria-pressed="active[n] === i"
        @click="select(n, i)"
      >
        {{ option }}
      </button>
    </div>
  </template>
</template>
<style scoped>
.segment {
  position: relative;
  display: grid;
  grid-template-columns: repeat(var(--segment-count), minmax(0, 1fr));
  padding: 3px;
  margin-bottom: 10px;
  border: 1px solid var(--m-border-color);
  border-radius: 99px;
  background: var(--m-fill-color-2);
}
.segment-track {
  position: absolute;
  inset: 3px;
  pointer-events: none;
}
.segment-slider {
  width: calc(100% / var(--segment-count));
  height: 100%;
  border-radius: 99px;
  background: var(--m-bg-container);
  box-shadow: 0 1px 3px rgb(0 0 0 / 8%);
  transition: transform 240ms var(--m-motion-ease-out);
}
.primary .segment-slider {
  background: var(--m-primary-color);
}
.segment button {
  position: relative;
  min-height: 30px;
  padding-inline: 2px;
  color: var(--m-text-secondary);
  font-size: 12px;
  font-weight: 600;
}
.sm button {
  min-height: 26px;
}
.lg button {
  min-height: 32px;
  font-size: 14px;
}
.primary button[aria-pressed='true'] {
  color: white;
}
.segment button[aria-pressed='true'] {
  font-weight: 700;
}
</style>
