<script setup lang="ts">
import { inject } from 'vue';
import { withBase } from 'vitepress';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
</script>
<template>
  <h3 class="m-demo-section-title">头像组（AvatarGroup）</h3>
  <div class="mp-card avatar-group">
    <img
      v-for="index in 2"
      :key="index"
      :src="withBase('/images/demos/avatar-' + index + '.jpg')"
      :alt="'成员 ' + index"
    /><span class="letter">A</span
    ><button
      type="button"
      aria-label="查看其余 2 位成员"
      @click="toast?.('还有 2 位成员')"
    >
      +2
    </button>
  </div>
</template>
<style scoped>
.avatar-group {
  display: flex;
  align-items: center;
  padding: 20px;
}
.avatar-group > * {
  width: 36px;
  height: 36px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--m-bg-container);
  position: relative;
}
.avatar-group > * + * {
  margin-left: -8px;
}
.avatar-group span,
.avatar-group button {
  display: grid;
  place-items: center;
  font-size: 12px;
}
.letter {
  background: var(--m-primary-color);
  color: #fff;
}
.avatar-group button {
  background: var(--m-primary-color-light);
  color: var(--m-primary-color);
}
</style>
