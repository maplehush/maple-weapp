<script setup lang="ts">
import { computed, onUnmounted, ref } from "vue";
import CascaderPanel from "./CascaderPanel.vue";
import SelectorSheet from "./SelectorSheet.vue";
interface Node {
  label: string;
  value: string;
  children?: Node[];
  leaf?: boolean;
  disabled?: boolean;
}
const tree: Node[] = [
  {
    label: "浙江",
    value: "zj",
    children: [
      {
        label: "杭州",
        value: "hz",
        children: [
          { label: "西湖区", value: "xh", leaf: true },
          { label: "滨江区", value: "bj", leaf: true },
        ],
      },
      {
        label: "宁波",
        value: "nb",
        children: [{ label: "海曙区", value: "hs", leaf: true }],
      },
    ],
  },
  {
    label: "江苏",
    value: "js",
    children: [
      {
        label: "南京",
        value: "nj",
        children: [{ label: "玄武区", value: "xw", leaf: true }],
      },
    ],
  },
  { label: "不可选", value: "off", disabled: true },
];
const theme = ref("tab");
const visible = ref(false),
  lazy = ref(false),
  loading = ref(false),
  path = ref<Node[]>([]),
  active = ref(0),
  saved = ref<Node[]>([]),
  options = ref<Node[]>(tree);
let timer: ReturnType<typeof setTimeout> | undefined;
const list = computed(() =>
  active.value === 0
    ? options.value
    : path.value[active.value - 1]?.children || [],
);
function close() {
  clearTimeout(timer);
  loading.value = false;
  visible.value = false;
}
function open(isLazy: boolean) {
  clearTimeout(timer);
  lazy.value = isLazy;
  options.value = isLazy
    ? tree.map((node) => ({
        label: node.label,
        value: node.value,
        disabled: node.disabled,
      }))
    : tree;
  path.value = [];
  active.value = 0;
  loading.value = false;
  visible.value = true;
}
function select(node: Node) {
  if (node.disabled || loading.value) return;
  path.value = path.value.slice(0, active.value);
  path.value.push(node);
  if (node.children?.length) {
    active.value++;
    return;
  }
  if (lazy.value && !node.leaf) {
    loading.value = true;
    const parent = tree.find((item) => item.value === node.value);
    timer = setTimeout(() => {
      if (!visible.value) return;
      node.children = parent?.children;
      loading.value = false;
      active.value++;
    }, 500);
    return;
  }
  saved.value = [...path.value];
  close();
}
onUnmounted(() => clearTimeout(timer));
</script>
<template>
  <h3 class="mp-sec">省市区逐级选择</h3>
  <label class="mp-cell"
    >垂直步骤风格<input
      type="checkbox"
      :checked="theme === 'step'"
      @change="theme = theme === 'tab' ? 'step' : 'tab'"
  /></label>
  <div class="mp-wrap-row">
    <button type="button" class="mp-btn mp-btn--primary" @click="open(false)">
      三级级联</button
    ><button type="button" class="mp-btn mp-btn--default" @click="open(true)">
      异步懒加载
    </button>
  </div>
  <p class="cascade-result">
    已确认：{{ saved.map((node) => node.label).join(" / ") || "请选择" }}
  </p>
  <SelectorSheet
    :visible="visible"
    title="级联选择"
    :confirm="false"
    @cancel="close"
  >
    <CascaderPanel
      :options="options"
      :path="path"
      :active="active"
      :theme="theme"
      :loading="loading"
      @active="active = $event"
      @select="select"
  /></SelectorSheet>
</template>
<style scoped>
.cascade-tabs {
  display: flex;
  gap: 18px;
  overflow: auto;
  padding: 15px;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 14px;
}
.cascade-tabs .active {
  color: var(--m-primary-color);
}
.cascade-list {
  height: 270px;
  overflow: auto;
}
.cascade-list button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 16px;
  color: var(--m-text-primary);
  font-size: 14px;
}
.cascade-list button:disabled {
  color: var(--m-disabled-text);
}
.cascade-result {
  margin: 16px 0;
  color: var(--m-text-secondary);
  font-size: 13px;
}
</style>
