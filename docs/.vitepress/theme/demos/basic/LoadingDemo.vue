<script setup lang="ts">
import { ref } from 'vue';

const vertical = ref(false);
const visible = ref(true);
</script>

<template>
  <h3 class="mp-sec">加载形态</h3>
  <div class="loading-controls">
    <button
      type="button"
      class="mp-btn mp-btn--default mp-btn--sm"
      :aria-pressed="vertical"
      @click="vertical = !vertical"
    >
      {{ vertical ? '切换为水平' : '切换为垂直' }}
    </button>
    <button type="button" class="mp-btn mp-btn--default mp-btn--sm" :aria-pressed="visible" @click="visible = !visible">
      {{ visible ? '结束加载' : '开始加载' }}
    </button>
  </div>
  <div v-if="visible" class="loading-examples" aria-label="加载示例">
    <div v-for="name in ['circular', 'aurora']" :key="name" class="mp-card loader-demo" :class="{ vertical }">
      <span class="mp-spin loader" :class="name" aria-hidden="true" />
      {{ name === 'circular' ? '环形加载' : '极光加载' }}
    </div>
  </div>
  <p v-else class="mp-card" role="status">加载已结束。</p>
</template>

<style scoped>
.loading-controls,
.loading-examples {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.loader-demo {
  display: flex;
  flex: 1;
  gap: 7px;
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
.vertical {
  flex-direction: column;
}
.loader {
  width: 20px;
  height: 20px;
  flex: none;
  border-radius: 50%;
}
.circular {
  border: 2px solid var(--m-border-level-2-color);
  border-top-color: var(--m-primary-color);
}
.aurora {
  background: conic-gradient(transparent, var(--m-primary-color));
  mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0);
}
</style>
