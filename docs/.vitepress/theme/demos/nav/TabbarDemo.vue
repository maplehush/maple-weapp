<script setup lang="ts">
import { inject, ref } from "vue";
import { demoToastKey } from "../context";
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
    title: "基础标签栏",
    active: "home",
    color: "",
    tabs: [
      { id: "home", icon: "house", label: "首页" },
      { id: "explore", icon: "compass", label: "发现" },
      { id: "msg", icon: "message-circle", label: "消息" },
      { id: "user", icon: "user", label: "我的" },
    ],
  },
  {
    title: "红点与数字徽标",
    active: "home",
    color: "",
    tabs: [
      { id: "home", icon: "house", label: "首页" },
      { id: "explore", icon: "compass", label: "发现", badge: "•" },
      { id: "msg", icon: "message-circle", label: "消息", badge: "8" },
      { id: "user", icon: "user", label: "我的", badge: "99+" },
    ],
  },
  {
    title: "毛玻璃与自定义主色",
    active: "grid",
    color: "#10b981",
    tabs: [
      { id: "grid", icon: "layout-grid", label: "组件" },
      { id: "star", icon: "star", label: "精选" },
      { id: "user", icon: "user", label: "我的" },
    ],
  },
  {
    title: "禁用标签项",
    active: "home",
    color: "",
    tabs: [
      { id: "home", icon: "house", label: "首页" },
      { id: "msg", icon: "message-circle", label: "消息", disabled: true },
      { id: "user", icon: "user", label: "我的" },
    ],
  },
]);
</script>
<template>
  <section v-for="group in groups" :key="group.title">
    <h3 class="mp-sec">{{ group.title }}</h3>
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
        :disabled="'disabled' in tab && tab.disabled"
        :aria-selected="group.active === tab.id"
        :class="{ active: group.active === tab.id }"
        @click="onTab(group, tab.id, index)"
      >
        <span class="tab-icon"
          ><i :class="['m-icon-glyph', 'm-icon-' + tab.icon]" /><small
            v-if="'badge' in tab"
            :class="{ dot: tab.badge === '•' }"
            >{{ tab.badge === "•" ? "" : tab.badge }}</small
          ></span
        ><span>{{ tab.label }}</span>
      </button>
    </div>
    <p class="tab-status">
      当前选中：{{ group.active }} · 再次点击可触发 reclick
    </p>
  </section>
</template>
<style scoped>
.tabbar-demo {
  display: flex;
  border: 1px solid var(--m-border-color);
  border-radius: 10px;
  background: var(--m-bg-glass);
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
