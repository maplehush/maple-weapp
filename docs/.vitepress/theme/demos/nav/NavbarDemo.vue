<script setup lang="ts">
import { inject, ref } from "vue";
import NavFrame from "./NavFrame.vue";
import { demoToastKey } from "../context";
const toast = inject(demoToastKey);
const keyword = ref("");
const backTopTrigger = ref("double"),
  backTopCount = ref(0),
  backTopList = ref<HTMLElement>();
let lastTapAt: number | undefined;
function onBarTap() {
  if (backTopTrigger.value === "none") return;
  const now = Date.now();
  if (
    backTopTrigger.value === "single" ||
    (lastTapAt !== undefined && now >= lastTapAt && now - lastTapAt <= 300)
  ) {
    lastTapAt = undefined;
    backTopCount.value++;
    backTopList.value?.scrollTo({ top: 0, behavior: "smooth" });
  } else lastTapAt = now;
}
</script>
<template>
  <p class="nav-notice">
    预览说明：状态栏与胶囊仅模拟微信原生环境，真实胶囊由微信客户端渲染，并非
    m-navbar 自带。
  </p>
  <h3 class="mp-sec">标题手势回顶</h3>
  <label class="mp-cell"
    >回顶方式<select
      v-model="backTopTrigger"
      aria-label="回顶方式"
      @change="lastTapAt = undefined"
    >
      <option value="double">双击</option>
      <option value="single">单击</option>
      <option value="none">关闭</option>
    </select></label
  >
  <NavFrame
    ><div class="nav-demo" @click="onBarTap">
      <button type="button" @click.stop="toast?.('返回操作')">返回</button
      ><strong>点击标题回顶</strong
      ><button type="button" @click.stop="toast?.('右侧操作')">操作</button>
    </div></NavFrame
  >
  <div
    ref="backTopList"
    class="navbar-backtop-list"
    tabindex="0"
    aria-label="回顶演示列表"
  >
    <p v-for="i in 20" :key="i">列表条目 {{ i }}</p>
  </div>
  <p aria-live="polite">已触发回顶 {{ backTopCount }} 次（左右操作独立响应）</p>
  <h3 class="mp-sec">基础居中与右侧操作</h3>
  <NavFrame>
    <div class="nav-demo">
      <button type="button" aria-label="返回" @click="toast?.('触发返回操作')">
        返回
      </button>
      <strong>组件详情</strong>
      <button type="button" class="nav-action" @click="toast?.('已保存')">
        保存
      </button>
    </div>
  </NavFrame>
  <h3 class="mp-sec">左对齐标题与副标题</h3>
  <NavFrame>
    <div class="nav-demo nav-left">
      <div>
        <strong>枫叶组件库</strong>
        <p>Pure Native WeApp UI</p>
      </div>
    </div>
  </NavFrame>
  <h3 class="mp-sec">自定义背景与文字色</h3>
  <NavFrame dark background="var(--m-primary-color)">
    <div class="nav-demo brand"><strong>品牌主题顶栏</strong></div>
  </NavFrame>
  <NavFrame dark background="#1d2129">
    <div class="nav-demo night"><strong>深邃暗夜顶栏</strong></div>
  </NavFrame>
  <h3 class="mp-sec">内嵌搜索框</h3>
  <NavFrame>
    <div class="nav-demo nav-search">
      <label
        ><span class="m-icon-glyph m-icon-search" aria-hidden="true" /><input
          v-model="keyword"
          type="search"
          aria-label="搜索组件"
          placeholder="搜索组件、图标或 Token…"
      /></label>
      <button
        type="button"
        aria-label="搜索设置"
        @click="toast?.('打开搜索设置')"
      >
        <span
          class="m-icon-glyph m-icon-sliders-horizontal"
          aria-hidden="true"
        />
      </button>
    </div>
  </NavFrame>
  <h3 class="mp-sec">自定义两侧图标</h3>
  <NavFrame>
    <div class="nav-demo">
      <div class="nav-icons">
        <button
          type="button"
          aria-label="探索返回"
          @click="toast?.('触发返回操作')"
        >
          <span
            class="m-icon-glyph m-icon-chevron-left"
            aria-hidden="true"
          /></button
        ><span class="m-icon-glyph m-icon-layout-grid" aria-hidden="true" />
      </div>
      <strong>探索发现</strong
      ><button type="button" aria-label="消息" @click="toast?.('暂无新消息')">
        <span class="m-icon-glyph m-icon-message-circle" aria-hidden="true" />
      </button>
    </div>
  </NavFrame>
  <h3 class="mp-sec">左侧双键胶囊</h3>
  <NavFrame
    v-for="dark in [false, true]"
    :key="String(dark)"
    :dark="dark"
    :background="dark ? 'var(--m-primary-color)' : undefined"
    ><div class="nav-demo capsule-demo" :class="{ brand: dark }">
      <div class="left-capsule" :class="{ dark }">
        <button
          type="button"
          aria-label="胶囊返回"
          @click="toast?.('触发返回事件')"
        >
          <i class="m-icon-glyph m-icon-chevron-left" /></button
        ><i class="left-capsule-sep" /><button
          type="button"
          aria-label="胶囊首页"
          @click="toast?.('触发首页事件')"
        >
          <i class="m-icon-glyph m-icon-house" />
        </button>
      </div>
      <strong>标题文字</strong>
    </div></NavFrame
  >
</template>
<style scoped>
.nav-notice {
  padding: 10px;
  background: var(--m-primary-color-light);
  color: var(--m-text-secondary);
  font-size: 12px;
  line-height: 1.6;
}
.nav-demo > button,
.nav-icons {
  flex-shrink: 0;
}
.demo-nav-frame + .demo-nav-frame {
  margin-top: 8px;
}
.nav-demo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-height: 44px;
  padding: 8px 96px 8px 12px;
  box-sizing: border-box;
  background: var(--m-bg-container);
  font-size: 13px;
}
.nav-demo strong {
  font-size: 14px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-weight: 600;
}
.nav-demo p {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin-top: 3px;
}
.nav-left {
  justify-content: flex-start;
}
.nav-action {
  color: var(--m-primary-color);
}
.brand,
.night {
  justify-content: center;
  color: white;
}
.brand {
  background: var(--m-primary-color);
}
.night {
  background: linear-gradient(135deg, #1d2129, #334155);
}
.nav-search label {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  flex: 1;
  padding: 7px 10px;
  border-radius: 99px;
  background: var(--m-fill-color-2);
}
.nav-search input {
  width: 0;
  min-width: 0;
  flex: 1;
  font-size: 12px;
}
.nav-icons {
  display: flex;
  gap: 6px;
}
.nav-notice {
  margin-bottom: 16px;
}
:deep(.demo-nav-frame:last-child) {
  margin-bottom: 60px;
}
.nav-demo {
  padding-right: 104px;
}
.left-capsule {
  display: inline-flex;
  align-items: center;
  height: 32px;
  border-radius: 999px;
  border: 1px solid var(--m-border-color);
  background: rgb(255 255 255 / 72%);
  flex: none;
  color: var(--m-text-primary);
  overflow: hidden;
}
.left-capsule button {
  width: 34px;
  height: 100%;
}
.left-capsule.dark {
  color: white;
  background: rgb(0 0 0 / 24%);
  border-color: rgb(255 255 255 / 26%);
}
.left-capsule-sep {
  height: 15px;
  width: 1px;
  background: var(--m-border-color);
}
.capsule-demo {
  position: relative;
  justify-content: space-between;
}
.capsule-demo strong {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  max-width: calc(100% - 200px);
}
</style>

<style scoped>
.navbar-backtop-list {
  height: 140px;
  overflow-y: auto;
  padding: 8px 12px;
  background: var(--m-bg-container);
}
</style>
