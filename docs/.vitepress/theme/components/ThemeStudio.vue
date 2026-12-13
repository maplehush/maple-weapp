<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const presets = [
  { name: '默认蓝', hex: '#2563eb' },
  { name: '炽枫橙', hex: '#fa541c' },
  { name: '森林绿', hex: '#10b981' },
  { name: '暗夜紫', hex: '#8b5cf6' },
];

const color = ref('#2563eb');
const radius = ref(10);
const mode = ref<'light' | 'dark'>('light');
const codeTab = ref<'provider' | 'wxss'>('provider');
const copyStatus = ref('');

const rgb = computed(() => {
  const h = color.value.replace('#', '');
  const full =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h;
  const n = parseInt(full, 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
});

const generatedCode = computed(() => {
  if (codeTab.value === 'provider') {
    return `<m-config-provider
  theme="${mode.value}"
  theme-vars="{{ {
    '--m-primary-color': '${color.value}',
    '--m-primary-rgb': '${rgb.value}',
    '--m-radius-default': '${radius.value * 2}rpx'
  } }}"
>
  <!-- 放置需要应用主题的组件 -->
</m-config-provider>`;
  }
  return `/* app.wxss 全局覆写 */
page {
  --m-primary-color: ${color.value};
  --m-primary-rgb: ${rgb.value};
  --m-radius-default: ${radius.value * 2}rpx;
}`;
});

watch(generatedCode, () => {
  copyStatus.value = '';
});

async function copyCode() {
  try {
    await navigator.clipboard.writeText(generatedCode.value);
    copyStatus.value = '已复制';
  } catch {
    copyStatus.value = '复制未完成，请选中代码手动复制';
  }
}
</script>

<template>
  <div class="studio-wrap">
    <div class="studio-panel">
      <h1>主题工坊 Theme Studio</h1>
      <p class="studio-desc">
        可视化调试 <code>&lt;m-config-provider&gt;</code> 与三级 CSS 变量，一键生成小程序接入代码。
      </p>

      <div class="studio-block">
        <div class="studio-label">
          <span>品牌主色</span><code>{{ color.toUpperCase() }}</code>
        </div>
        <div class="swatch-row">
          <button
            v-for="p in presets"
            :key="p.hex"
            class="swatch-btn"
            :class="{ active: color.toLowerCase() === p.hex }"
            :aria-pressed="color.toLowerCase() === p.hex"
            @click="color = p.hex"
          >
            <span class="dot" :style="{ background: p.hex }" />
            {{ p.name }}
          </button>
          <label class="swatch-btn">
            <input v-model="color" type="color" class="color-input" />
            自定义
          </label>
        </div>
      </div>

      <div class="studio-block">
        <div class="studio-label">
          <span>圆角预设</span><code>{{ radius * 2 }}rpx</code>
        </div>
        <div class="seg-row">
          <button
            v-for="r in [6, 10, 14]"
            :key="r"
            class="seg-btn"
            :class="{ active: radius === r }"
            :aria-pressed="radius === r"
            @click="radius = r"
          >
            {{ r === 6 ? '紧凑 12rpx' : r === 10 ? '默认 20rpx' : '圆润 28rpx' }}
          </button>
        </div>
      </div>

      <div class="studio-block">
        <div class="studio-label"><span>预览明暗模式</span></div>
        <div class="seg-row">
          <button
            class="seg-btn"
            :class="{ active: mode === 'light' }"
            :aria-pressed="mode === 'light'"
            @click="mode = 'light'"
          >
            浅色 Light
          </button>
          <button
            class="seg-btn"
            :class="{ active: mode === 'dark' }"
            :aria-pressed="mode === 'dark'"
            @click="mode = 'dark'"
          >
            深色 Dark
          </button>
        </div>
      </div>

      <div class="code-card">
        <div class="code-head">
          <div class="tabs">
            <button
              :class="{ active: codeTab === 'provider' }"
              :aria-pressed="codeTab === 'provider'"
              @click="codeTab = 'provider'"
            >
              m-config-provider
            </button>
            <button
              :class="{ active: codeTab === 'wxss' }"
              :aria-pressed="codeTab === 'wxss'"
              @click="codeTab = 'wxss'"
            >
              app.wxss
            </button>
          </div>
          <button class="copy-btn" @click="copyCode">复制代码</button>
        </div>
        <pre><code>{{ generatedCode }}</code></pre>
      </div>
      <p v-if="copyStatus" class="copy-status" role="status">{{ copyStatus }}</p>
    </div>

    <div class="studio-preview-col">
      <div class="mini-phone" :data-mode="mode" :style="{ '--p-color': color, '--p-radius': `${radius}px` }">
        <div class="mini-nav">主题实时预览</div>
        <div class="mini-body">
          <div class="btn-row">
            <span class="demo-btn primary">主按钮</span>
            <span class="demo-btn outline">描边按钮</span>
          </div>
          <div class="demo-card">
            <div class="card-title">进度条与圆角联动</div>
            <div class="bar-track"><div class="bar-fill" /></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.studio-wrap {
  max-width: 1120px;
  margin: 0 auto;
  padding: 36px 24px 72px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 32px;
  align-items: start;
}
.studio-panel {
  padding: 24px;
  border-radius: 16px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg-soft);
}
.studio-panel h1 {
  font-size: 24px;
  font-weight: 800;
  margin: 0 0 8px;
}
.studio-desc {
  font-size: 14px;
  color: var(--vp-c-text-2);
  margin: 0 0 22px;
}
.studio-block {
  margin-bottom: 20px;
}
.studio-label {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 10px;
}
.swatch-row,
.seg-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.swatch-btn,
.seg-btn {
  height: 36px;
  padding: 0 12px;
  border-radius: 9px;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  font-size: 13px;
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
}
.seg-btn {
  flex: 1;
  justify-content: center;
}
.swatch-btn.active,
.seg-btn.active {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}
.dot {
  width: 13px;
  height: 13px;
  border-radius: 50%;
}
.color-input {
  width: 18px;
  height: 18px;
  border: none;
  padding: 0;
  background: none;
  cursor: pointer;
}
.code-card {
  border-radius: 12px;
  overflow: hidden;
  background: #0f172a;
  color: #e2e8f0;
}
.code-head {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.05);
}
.tabs {
  display: flex;
  gap: 6px;
}
.tabs button,
.copy-btn {
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 12px;
  color: #94a3b8;
  cursor: pointer;
}
.tabs button.active {
  background: rgba(255, 255, 255, 0.14);
  color: #fff;
  font-weight: 600;
}
.code-card pre {
  margin: 0;
  padding: 14px;
  font-size: 12.5px;
  overflow-x: auto;
  line-height: 1.6;
}
.mini-phone {
  width: min(100%, 340px);
  margin-inline: auto;
  border-radius: 36px;
  border: 9px solid #18181b;
  overflow: hidden;
  background: #f7f7f8;
  color: #18181b;
}
.mini-phone[data-mode='dark'] {
  background: #111114;
  color: #f4f4f5;
}
.mini-nav {
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  border-bottom: 1px solid rgba(128, 128, 128, 0.14);
}
.mini-body {
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.btn-row {
  display: flex;
  gap: 8px;
}
.demo-btn {
  flex: 1;
  height: 38px;
  border-radius: var(--p-radius);
  font-size: 13px;
  font-weight: 600;
  display: grid;
  place-items: center;
}
.demo-btn.primary {
  background: var(--p-color);
  color: #fff;
  border: none;
}
.demo-btn.outline {
  background: transparent;
  color: var(--p-color);
  border: 1px solid var(--p-color);
}
.copy-status {
  margin: 8px 0 0;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.demo-card {
  padding: 14px;
  border-radius: var(--p-radius);
  background: rgba(128, 128, 128, 0.08);
}
.card-title {
  font-size: 12.5px;
  font-weight: 600;
  margin-bottom: 8px;
}
.bar-track {
  height: 8px;
  border-radius: 99px;
  background: rgba(128, 128, 128, 0.18);
  overflow: hidden;
}
.bar-fill {
  width: 68%;
  height: 100%;
  background: var(--p-color);
  border-radius: 99px;
}
@media (max-width: 900px) {
  .studio-wrap {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 480px) {
  .studio-wrap,
  .studio-panel {
    padding-inline: 14px;
  }
}
</style>
