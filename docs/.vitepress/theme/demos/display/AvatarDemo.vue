<script setup lang="ts">
import { withBase } from 'vitepress';
import { ref } from 'vue';
import AvatarGroupDemo from './AvatarGroupDemo.vue';

const square = ref(false);
const group = [
  { initials: 'A', color: '#2563eb' },
  { initials: 'B', color: '#c2410c' },
  { initials: 'C', color: '#6d28d9' },
];
</script>

<template>
  <h3 class="mp-sec">头像形态与叠加组</h3>
  <div class="mp-card mp-wrap-row avatar-samples">
    <img class="avatar" :class="{ square }" :src="withBase('/logo.svg')" alt="Maple 图片头像" width="38" height="38" />
    <span class="avatar fallback" :class="{ square }" role="img" aria-label="图标头像">
      <span class="m-icon-glyph m-icon-user" aria-hidden="true" />
    </span>
    <div class="avatar-group" aria-label="三人头像组">
      <span
        v-for="person in group"
        :key="person.initials"
        class="avatar stacked"
        :style="{ backgroundColor: person.color }"
      >
        {{ person.initials }}
      </span>
    </div>
  </div>
  <button type="button" class="mp-btn mp-btn--default mp-btn--sm" :aria-pressed="square" @click="square = !square">
    {{ square ? '切换圆形头像' : '切换方形头像' }}
  </button>
  <AvatarGroupDemo />
</template>

<style scoped>
.avatar-samples {
  gap: 14px;
  margin-bottom: 10px;
}
.avatar {
  display: grid;
  flex: none;
  place-content: center;
  width: 38px;
  height: 38px;
  overflow: hidden;
  border-radius: 50%;
  color: white;
}
.square {
  border-radius: 9px;
}
.fallback {
  background: var(--m-primary-color);
}
.avatar-group {
  display: flex;
}
.stacked {
  width: 32px;
  height: 32px;
  border: 2px solid var(--m-bg-container);
  font-size: 12px;
  font-weight: 700;
}
.stacked + .stacked {
  margin-inline-start: -9px;
}
</style>
