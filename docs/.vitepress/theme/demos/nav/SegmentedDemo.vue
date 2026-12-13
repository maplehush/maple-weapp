<script setup lang="ts">
import { ref } from 'vue';

const options = ['云端展示', '原生实验室', '全部作品'];
const active = ref(0);
</script>

<template>
  <h3 class="mp-sec">分段切换</h3>
  <div class="segment" role="group" aria-label="选择展示模式">
    <div class="segment-track" aria-hidden="true">
      <div class="segment-slider" :style="{ transform: `translateX(${active * 100}%)` }" />
    </div>
    <button
      v-for="(option, index) in options"
      :key="option"
      type="button"
      :aria-pressed="active === index"
      @click="active = index"
    >
      {{ option }}
    </button>
  </div>
</template>

<style scoped>
.segment {
  position: relative;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  padding: 3px;
  border: 1px solid var(--m-border-level-1-color);
  border-radius: 99px;
  background: var(--m-bg-color-secondarycontainer);
}
.segment-track {
  position: absolute;
  inset: 3px;
  pointer-events: none;
}
.segment-slider {
  width: calc(100% / 3);
  height: 100%;
  border-radius: 99px;
  background: var(--m-primary-color);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.segment button {
  position: relative;
  min-height: 30px;
  padding-inline: 2px;
  color: var(--m-text-color-secondary);
  font-size: 12px;
  font-weight: 600;
}
.segment button[aria-pressed='true'] {
  color: var(--m-text-color-anti);
}
</style>
