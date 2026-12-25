<script setup lang="ts">
import { ref } from 'vue';
const active = ref([0, 0, 0]);
const labels = ['日', '周', '月'];
</script>
<template>
  <h3 class="m-demo-section-title">基础用法</h3>
  <div class="mp-card center">
    <div class="segment inline" role="group" aria-label="基础分段">
      <i :style="{ transform: `translateX(${active[0] * 100}%)` }" /><button
        v-for="(label, index) in labels"
        :key="label"
        type="button"
        :aria-pressed="active[0] === index"
        @click="active[0] = index"
      >
        {{ label }}
      </button>
    </div>
  </div>
  <h3 class="m-demo-section-title">通栏与禁用</h3>
  <div class="mp-card">
    <div
      v-for="g in [1, 2]"
      :key="g"
      class="segment"
      :class="{ disabled: g === 2 }"
      role="group"
      :aria-label="g === 2 ? '禁用分段' : '通栏分段'"
    >
      <i :style="{ transform: `translateX(${active[g] * 100}%)` }" /><button
        v-for="(label, index) in labels"
        :key="label"
        type="button"
        :disabled="g === 2"
        :aria-pressed="active[g] === index"
        @click="active[g] = index"
      >
        {{ label }}
      </button>
    </div>
  </div>
</template>
<style scoped>
.center {
  text-align: center;
}
.segment {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 3px;
  border-radius: 99px;
  background: var(--m-fill-color-2);
  margin: 8px 0;
}
.segment.inline {
  display: inline-grid;
  width: 180px;
}
.segment i {
  position: absolute;
  top: 3px;
  bottom: 3px;
  left: 3px;
  width: calc((100% - 6px) / 3);
  border-radius: 99px;
  background: var(--m-bg-container);
  box-shadow: 0 1px 3px #0001;
  transition: transform 240ms var(--m-motion-ease-out);
}
.segment button {
  position: relative;
  z-index: 1;
  padding: 8px;
  color: var(--m-text-secondary);
  font-size: 13px;
}
.segment button[aria-pressed='true'] {
  color: var(--m-primary-color);
  font-weight: 600;
}
.segment.disabled {
  opacity: 0.45;
}
</style>
