<script setup lang="ts">
import { computed, inject, ref } from "vue";
import { CUSTOM_EMPTY_IMAGE } from "../../../../../example/pages/shared/experience";
import { demoToastKey } from "../context";
const toast = inject(demoToastKey);
const presets = [
  {
    id: "default",
    label: "空数据",
    icon: "inbox",
    title: "暂无数据",
    description: "当前列表还没有任何内容",
  },
  {
    id: "search",
    label: "无搜索",
    icon: "search",
    title: "未找到相关结果",
    description: "换个关键词再试试吧",
  },
  {
    id: "network",
    label: "断网",
    icon: "wifi-off",
    title: "网络连接异常",
    description: "请检查网络设置后重新加载",
  },
  {
    id: "error",
    label: "加载失败",
    icon: "circle-alert",
    title: "加载失败",
    description: "服务开了一点小差，请稍后重试",
  },
];
const preset = ref("default");
const selected = computed(() =>
  presets.find((item) => item.id === preset.value)!,
);
</script>
<template>
  <h3 class="mp-sec">语义预设</h3>
  <div class="mp-wrap-row">
    <button
      v-for="item in presets"
      :key="item.id"
      type="button"
      class="mp-btn mp-btn--sm"
      :class="preset === item.id ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="preset === item.id"
      @click="preset = item.id"
    >
      {{ item.label }}
    </button>
  </div>
  <div class="empty-preview" aria-live="polite">
    <span
      class="empty-icon m-icon-glyph"
      :class="`m-icon-${selected.icon}`"
      aria-hidden="true"
    />
    <strong>{{ selected.title }}</strong>
    <p>{{ selected.description }}</p>
    <button
      class="mp-btn mp-btn--primary mp-btn--sm"
      type="button"
      @click="toast?.('已触发刷新操作')"
    >
      {{ preset === "network" || preset === "error" ? "重新加载" : "刷新列表" }}
    </button>
  </div>
  <h3 class="mp-sec">紧凑卡片模式</h3>
  <div class="empty-preview compact">
    <span
      class="empty-icon m-icon-glyph m-icon-search"
      aria-hidden="true"
    /><strong>暂无匹配组件</strong>
    <p>试试输入 button、form 或 toast</p>
  </div>
  <h3 class="mp-sec">自定义图片与底部描述</h3>
  <div class="empty-preview">
    <img
      :src="CUSTOM_EMPTY_IMAGE"
      class="custom-empty-image"
      alt="自定义品牌插画"
    /><strong>暂无收藏内容</strong>
    <p>这里支持传入自定义插画或品牌图形</p>
    <button
      type="button"
      class="mp-btn mp-btn--primary mp-btn--sm"
      @click="toast?.('去探索内容')"
    >
      去探索内容
    </button>
    <p>或前往帮助中心查看完整接入文档</p>
  </div>
</template>
<style scoped>
.empty-preview {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0;
  padding: 36px 24px;
  margin-top: 12px;
  text-align: center;
  font-size: 14px;
}
.empty-icon {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  color: var(--m-text-placeholder);
  font-size: 48px;
}
.empty-preview strong {
  margin-top: 12px;
  font-size: 15px;
  font-weight: 600;
}
.empty-preview p {
  color: var(--m-text-secondary);
  font-size: 13px;
  line-height: 1.5;
}
.compact {
  padding: 20px 12px;
}
.compact .empty-icon {
  width: 40px;
  height: 40px;
  font-size: 24px;
}
.custom-empty-image {
  width: 90px;
  height: 90px;
  object-fit: contain;
}
</style>

<style scoped>
.empty-preview button {
  margin-top: 20px;
}
.empty-preview p {
  margin: 6px 0 0;
}
</style>
