<script setup lang="ts">
import { ref } from 'vue';
const progress = ref(0);
const cards = ['🍎', '🍊', '🍋', '🍇', '🍓', '🍒'];
function onScroll(event: Event) {
  const view = event.target as HTMLElement;
  const max = view.scrollWidth - view.clientWidth;
  progress.value = max > 0 ? Math.max(0, Math.min(1, view.scrollLeft / max)) : 0;
}
</script>
<template>
  <div class="simple-scroll-demo">
    <h3 class="m-demo-section-title scroll-section-title">纵向滚动（默认）</h3>
    <p>indicator=true，纵向仍不显示指示条</p>
    <div class="vertical" tabindex="0" aria-label="纵向滚动列表">
      <div v-for="n in 12" :key="n" class="row">
        <strong>列表项目 {{ n }}</strong
        ><small>轻量纯滚动容器</small>
      </div>
    </div>
    <h3 class="m-demo-section-title scroll-section-title">横向滚动（带联动指示条）</h3>
    <div class="horizontal" tabindex="0" aria-label="横向滚动列表" @scroll="onScroll">
      <div class="content">
        <div v-for="(emoji, n) in cards" :key="emoji" class="card">
          <span>{{ emoji }}</span>水果 {{ n + 1 }}
        </div>
      </div>
    </div>
    <div class="indicator">
      <i :style="{ transform: `translate3d(${progress * 26}px,0,0)` }" />
    </div>
    <h3 class="m-demo-section-title scroll-section-title">横向滚动（隐藏指示条）</h3>
    <div class="horizontal" tabindex="0" aria-label="分类标签">
      <div class="content">
        <span
          v-for="tag in ['推荐', '数码', '家居', '运动', '美食', '旅行', '阅读']"
          :key="tag"
          class="tag"
          >{{ tag }}</span
        >
      </div>
    </div>
  </div>
</template>
<style scoped>
.simple-scroll-demo {
  padding: 16px;
  color: var(--m-text-primary);
}
.scroll-section-title {
  display: flex;
  align-items: center;
  gap: 7px;
  margin: 24px 0 10px;
  font-size: 15px;
  line-height: 1.3;
  font-weight: 600;
  color: var(--m-text-primary);
}
.scroll-section-title:first-child {
  margin-top: 8px;
}
.scroll-section-title::before {
  content: '';
  width: 3px;
  height: 14px;
  border-radius: 99px;
  background: var(--m-primary-color);
  flex-shrink: 0;
}
p,
small {
  color: var(--m-text-secondary);
  font-size: 11px;
}
.vertical {
  border-radius: 8px;
  background: var(--m-bg-container);
  height: 180px;
  overflow-y: auto;
  scrollbar-width: none;
}
.row {
  padding: 12px;
  border-bottom: 1px solid var(--m-border-color);
}
.row:last-child {
  border-bottom: 0;
}
.row strong,
.row small {
  display: block;
}
.horizontal {
  overflow-x: auto;
  scrollbar-width: none;
}
.horizontal::-webkit-scrollbar,
.vertical::-webkit-scrollbar {
  display: none;
}
.content {
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 10px;
}
.card {
  flex: 0 0 90px;
  padding: 15px 0;
  text-align: center;
  border-radius: 8px;
  background: var(--m-bg-container);
  font-size: 12px;
}
.card span {
  display: block;
  font-size: 28px;
}
.indicator {
  width: 42px;
  height: 4px;
  margin: 10px auto 0;
  border-radius: 99px;
  background: var(--m-border-color);
  overflow: hidden;
}
.indicator i {
  display: block;
  width: 16px;
  height: 100%;
  border-radius: inherit;
  background: var(--m-primary-color);
}
.tag {
  flex-shrink: 0;
  padding: 7px 12px;
  border-radius: 99px;
  background: var(--m-bg-container);
  font-size: 12px;
}
</style>
