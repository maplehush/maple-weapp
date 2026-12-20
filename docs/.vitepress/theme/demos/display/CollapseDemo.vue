<script setup lang="ts">
import { ref, useId } from 'vue';
const list = [
  {
    q: '为什么选择纯原生架构？',
    a: '直接使用微信小程序原生组件与 glass-easel，无第三方运行时依赖。',
  },
  {
    q: '支持 TypeScript 严格模式吗？',
    a: '全量源码 strict TS 编写，发包附带完整 .d.ts 类型声明。',
  },
  {
    q: '如何定制品牌主题色？',
    a: '在 app.wxss 覆写 --m-primary-color 或使用 <m-config-provider>。',
  },
];
const active = ref<number | null>(0);
const id = useId();
</script>

<template>
  <h3 class="mp-sec">手风琴互斥展开</h3>
  <div class="mp-cell-group">
    <div v-for="(item, i) in list" :key="item.q" class="collapse-item">
      <button
        type="button"
        class="mp-cell is-clickable"
        style="border-bottom: none"
        :aria-expanded="active === i"
        :aria-controls="`${id}-${i}`"
        @click="active = active === i ? null : i"
      >
        <span style="font-weight: 600">{{ item.q }}</span>
        <span
          class="m-icon-glyph m-icon-chevron-down"
          aria-hidden="true"
          :style="{
            transform: active === i ? 'rotate(180deg)' : 'none',
            transition: 'transform 0.2s',
          }"
        />
      </button>
      <div
        class="collapse-grid"
        :class="{ expanded: active === i }"
        :inert="active !== i"
        :aria-hidden="active !== i"
        :id="`${id}-${i}`"
      >
        <div class="collapse-clip">
          <p>{{ item.a }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.collapse-item + .collapse-item {
  border-top: 1px solid var(--m-border-color);
}
.collapse-grid {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 240ms var(--m-motion-ease-out);
}
.collapse-grid.expanded {
  grid-template-rows: 1fr;
}
.collapse-clip {
  min-height: 0;
  overflow: hidden;
}
.collapse-clip p {
  padding: 0 13px 12px;
  font-size: 12px;
  color: var(--m-text-secondary);
  line-height: 1.6;
}
</style>
