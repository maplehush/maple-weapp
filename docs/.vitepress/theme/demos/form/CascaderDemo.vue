<script setup lang="ts">
import { ref } from 'vue';
import CascaderPanel from './CascaderPanel.vue';
import SelectorSheet from './SelectorSheet.vue';
interface Node {
  label: string;
  value: string;
  children?: Node[];
  leaf?: boolean;
  disabled?: boolean;
}
const tree: Node[] = [
  {
    label: '浙江',
    value: 'zj',
    children: [
      {
        label: '杭州',
        value: 'hz',
        children: [
          { label: '西湖区', value: 'xh', leaf: true },
          { label: '滨江区', value: 'bj', leaf: true },
        ],
      },
      {
        label: '宁波',
        value: 'nb',
        children: [{ label: '海曙区', value: 'hs', leaf: true }],
      },
    ],
  },
  {
    label: '江苏',
    value: 'js',
    children: [
      {
        label: '南京',
        value: 'nj',
        children: [{ label: '玄武区', value: 'xw', leaf: true }],
      },
    ],
  },
  { label: '不可选', value: 'off', disabled: true },
];
const theme = 'tab';
const visible = ref(false),
  path = ref<Node[]>([]),
  active = ref(0),
  saved = ref<Node[]>([]);
const options = tree;
function close() {
  visible.value = false;
}
function open() {
  path.value = [...saved.value];
  active.value = Math.max(0, path.value.length - 1);
  visible.value = true;
}
function select(node: Node) {
  if (node.disabled) return;
  path.value = path.value.slice(0, active.value);
  path.value.push(node);
  if (node.children?.length) {
    active.value++;
    return;
  }
  saved.value = [...path.value];
  close();
}
</script>
<template>
  <h3 class="m-demo-section-title">省市区三级联动</h3>
  <button type="button" class="mp-cell is-clickable" @click="open">
    <span>所在地区</span
    ><span>{{ saved.map((node) => node.label).join(' / ') || '请选择' }}　›</span>
  </button>
  <SelectorSheet :visible="visible" title="选择所在地区" :confirm="false" @cancel="close">
    <CascaderPanel
      :options="options"
      :path="path"
      :active="active"
      :theme="theme"
      :loading="false"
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
