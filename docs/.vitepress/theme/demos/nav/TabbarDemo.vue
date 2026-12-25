<script setup lang="ts">
import { inject, ref } from 'vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
function onTab(group: { active: string }, value: string, index: number) {
  if (group.active === value) {
    toast?.(`reclick: ${value}（index: ${index}）`);
    return;
  }
  group.active = value;
}
const groups = ref([
  {
    title: '基础用法',
    active: 'home',
    color: '',
    tabs: [
      { id: 'home', icon: 'house', label: '首页' },
      { id: 'grid', icon: 'layout-grid', label: '组件' },
      { id: 'mine', icon: 'user', label: '我的' },
    ],
  },
  {
    title: '徽标提示',
    active: 'home',
    color: '',
    tabs: [
      { id: 'home', icon: 'house', label: '首页' },
      { id: 'msg', icon: 'mail', label: '消息', badge: '9' },
      { id: 'mine', icon: 'user', label: '我的', badge: '•' },
    ],
  },
]);
</script>
<template>
  <section v-for="group in groups" :key="group.title">
    <h3 class="m-demo-section-title">{{ group.title }}</h3>
    <div
      class="tabbar-demo"
      :style="{ '--active-color': group.color || 'var(--m-primary-color)' }"
      role="tablist"
      :aria-label="group.title"
    >
      <button
        v-for="(tab, index) in group.tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="group.active === tab.id"
        :class="{ active: group.active === tab.id }"
        @click="onTab(group, tab.id, index)"
      >
        <span class="tab-icon"
          ><i :class="['m-icon-glyph', 'm-icon-' + tab.icon]" /><small
            v-if="'badge' in tab"
            :class="{ dot: tab.badge === '•' }"
            >{{ tab.badge === '•' ? '' : tab.badge }}</small
          ></span
        ><span>{{ tab.label }}</span>
      </button>
    </div>
  </section>
</template>
<style scoped>
.tabbar-demo {
  display: flex;
  border: 1px solid var(--m-border-color);
  border-radius: 10px;
  background: var(--m-bg-container);
  backdrop-filter: blur(12px);
  padding: 10px 0;
}
.tabbar-demo button {
  flex: 1;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 4px;
  color: var(--m-text-secondary);
  font-size: 12px;
}
.tabbar-demo .active {
  color: var(--active-color);
}
.tabbar-demo button:disabled {
  color: var(--m-disabled-text);
}
.tab-icon {
  position: relative;
  font-size: 20px;
}
.tab-icon small {
  position: absolute;
  left: 80%;
  top: -4px;
  background: var(--m-danger-color);
  color: white;
  font-size: 10px;
  border-radius: 8px;
  padding: 0 3px;
  white-space: nowrap;
}
.tab-status {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 6px;
}
.tab-icon small.dot {
  width: 6px;
  height: 6px;
  padding: 0;
  border-radius: 50%;
}
</style>
