<script setup lang="ts">
import { ref, useId } from 'vue';
const list = [
  { q: '什么是 maple-weapp？', a: '一套纯原生、零依赖的微信小程序 UI 组件库。' },
  {
    q: '支持深色模式吗？',
    a: '完整内置 Light / Dark 双语义变量与 theme-vars 换肤能力。',
  },
];
const active = ref<number | null>(null);
const id = useId();
</script>

<template>
  <h3 class="m-demo-section-title">基础与手风琴模式</h3>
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
