<script setup lang="ts">
import { ref } from 'vue';
const visible = ref(true);
const examples = [
  {
    theme: 'circular',
    vertical: false,
    text: '环形加载…',
    size: 20,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'aurora',
    vertical: false,
    text: '极光加载…',
    size: 20,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'circular',
    vertical: true,
    text: '垂直环形',
    size: 20,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'aurora',
    vertical: true,
    text: '垂直极光',
    size: 20,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'circular',
    vertical: false,
    text: '小号 32rpx',
    size: 16,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'circular',
    vertical: false,
    text: '大号 52rpx',
    size: 26,
    color: 'var(--m-primary-color)',
  },
  {
    theme: 'circular',
    vertical: false,
    text: '成功绿',
    size: 20,
    color: 'var(--m-success-color)',
  },
  {
    theme: 'circular',
    vertical: false,
    text: '琥珀橙',
    size: 20,
    color: 'var(--m-warning-color)',
  },
];
</script>
<template>
  <button
    type="button"
    class="mp-btn mp-btn--default mp-btn--sm"
    :aria-pressed="visible"
    @click="visible = !visible"
  >
    {{ visible ? '结束加载' : '开始加载' }}
  </button>
  <template
    v-for="(items, group) in [examples.slice(0, 4), examples.slice(4)]"
    :key="group"
  >
    <h3 class="mp-sec">
      {{ group === 0 ? '风格与排列方向' : '尺寸与主题色' }}
    </h3>
    <div class="loading-grid">
      <div
        v-for="item in items"
        :key="item.text"
        class="mp-card loading-tile"
        :class="{ vertical: item.vertical }"
      >
        <span
          v-if="visible"
          class="mp-spin loader"
          :class="item.theme"
          :style="{
            width: item.size + 'px',
            height: item.size + 'px',
            '--loader-color': item.color,
          }"
          aria-hidden="true"
        />
        <span>{{ visible ? item.text : '加载完成' }}</span>
      </div>
    </div>
  </template>
</template>
<style scoped>
.loading-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}
.loading-tile {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
  justify-content: center;
  min-height: 76px;
  padding: 12px 6px;
  font-size: 12px;
}
.vertical {
  flex-direction: column;
}
.loader {
  flex: none;
  border-radius: 50%;
}
.circular {
  border: 2px solid var(--m-border-color);
  border-top-color: var(--loader-color);
}
.aurora {
  background: conic-gradient(transparent, var(--loader-color));
  mask: radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0);
}
</style>
