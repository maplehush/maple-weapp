<script setup lang="ts">
import { ref } from 'vue';
const loading = ref(true);
const animation = ref('shimmer');
const presets = ['text', 'avatar-text', 'card', 'grid'];
</script>
<template>
  <h3 class="mp-sec">全局开关与动画</h3>
  <label class="mp-cell"
    ><span>显示骨架占位</span
    ><input v-model="loading" type="checkbox" aria-label="显示骨架占位"
  /></label>
  <div class="mp-wrap-row">
    <button
      v-for="item in ['shimmer', 'pulse', 'none']"
      :key="item"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="animation === item ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="animation === item"
      @click="animation = item"
    >
      {{ item }}
    </button>
  </div>
  <template v-for="preset in presets" :key="preset">
    <h3 class="mp-sec">{{ preset }}</h3>
    <div class="mp-card">
      <div
        v-if="loading"
        class="skeleton-demo"
        :class="[animation, { 'skeleton-grid': preset === 'grid' }]"
        :aria-label="`${preset} 骨架占位`"
        role="status"
      >
        <template v-if="preset === 'grid'"
          ><div v-for="i in 2" :key="i">
            <div class="skeleton-block cover" />
            <div class="skeleton-block line" />
            <div class="skeleton-block line short" /></div
        ></template>
        <template v-else>
          <div v-if="preset === 'card'" class="skeleton-block cover" />
          <div class="skeleton-flex">
            <div
              v-if="preset === 'avatar-text'"
              class="skeleton-block avatar"
            />
            <div class="skeleton-text">
              <div class="skeleton-block heading" />
              <div
                v-for="i in 3"
                :key="i"
                class="skeleton-block line"
                :class="{ short: i === 3 }"
              />
            </div>
          </div>
        </template>
      </div>
      <div v-else>
        <strong>内容已就绪</strong>
        <p class="mp-cell-meta">maple-weapp 原生组件与主题演示。</p>
      </div>
    </div>
  </template>
</template>
<style scoped>
.skeleton-demo {
  width: 100%;
}
.skeleton-block {
  position: relative;
  overflow: hidden;
  border-radius: 5px;
  background: var(--m-fill-color-2);
}
.shimmer .skeleton-block::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    90deg,
    transparent,
    var(--m-fill-color-3),
    transparent
  );
  animation: skeleton-shimmer 1.6s ease-in-out infinite;
}
.pulse .skeleton-block {
  animation: skeleton-pulse 1.6s ease-in-out infinite alternate;
}
.skeleton-flex {
  display: flex;
  gap: 12px;
}
.skeleton-text {
  flex: 1;
  min-width: 0;
}
.avatar {
  flex: none;
  width: 44px;
  height: 44px;
  border-radius: 50%;
}
.line {
  height: 14px;
  margin-bottom: 10px;
}
.short {
  width: 65%;
}
.heading {
  width: 45%;
  height: 16px;
  margin-bottom: 10px;
}
.cover {
  height: 100px;
  margin-bottom: 10px;
}
.skeleton-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
@keyframes skeleton-shimmer {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(100%);
  }
}
@keyframes skeleton-pulse {
  from {
    opacity: 1;
  }
  to {
    opacity: 0.45;
  }
}
</style>
