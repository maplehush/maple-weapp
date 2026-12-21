<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import MapleLogo from "./MapleLogo.vue";
import { useData, withBase } from "vitepress";
import { useDocTheme } from "../composables/useDocTheme";
import { useComponentCatalog } from "../composables/useComponentCatalog";
const { isDark } = useData();
const { currentSkin, skins, setSkin, getActiveSkin } = useDocTheme();
const { totalCount, categoryCount, nativeCount } = useComponentCatalog();
const mounted = ref(false);
onMounted(() => {
  mounted.value = true;
});
const dark = computed(() => mounted.value && isDark.value);
const themeCode = computed(
  () =>
    `<m-config-provider\n  theme="${dark.value ? "dark" : "light"}"\n  theme-vars="{{ themeVars }}"\n>\n  <!-- 页面内容 -->\n</m-config-provider>\n\n// data.themeVars = { primaryColor: '${getActiveSkin().hex}' }`,
);
const loading = ref(false);
const feedback = ref("点击按钮，体验加载态与重复点击拦截。");
let timer: ReturnType<typeof setTimeout> | undefined;
function tryLoading() {
  if (loading.value) return;
  loading.value = true;
  feedback.value = "正在处理中…";
  timer = setTimeout(() => {
    loading.value = false;
    feedback.value = "处理完成，可继续体验或浏览组件。";
  }, 1000);
}
onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="m-home-wrap">
    <div class="m-home-glow" />

    <section class="m-hero">
      <div style="display: flex; justify-content: center; margin-bottom: 16px">
        <MapleLogo :size="52" />
      </div>
      <div class="m-hero-badge">
        纯原生微信小程序 · {{ totalCount }} 套组件（{{ nativeCount }} 个原生组件） · 三级 CSS Token
      </div>
      <h1 class="m-hero-title">maple-weapp</h1>
      <p class="m-hero-sub">
        融合 Antdv Next 现代美学与原生交互的微信小程序 UI 组件库。<br />
        零第三方运行时依赖，全链路支持深浅色、WXS 手势驱动与微信胶囊自适应。
      </p>
      <div class="m-hero-ctas">
        <a :href="withBase('/components/button')" class="m-hero-btn is-primary"
          >开始浏览组件 →</a
        >
        <a
          :href="withBase('/components/overview')"
          class="m-hero-btn is-outline"
          >{{ totalCount }} 组件总览</a
        >
      </div>
    </section>

    <section class="m-bento-grid">
      <!-- 卡片 1：实时主题引擎 -->
      <div class="m-bento-card">
        <div class="m-bento-title">实时三级 CSS Token 主题引擎</div>
        <div class="m-bento-desc">
          点击色块或切换深浅色，整站与右侧模拟器同步换肤。
        </div>
        <div class="m-bento-skins">
          <button
            v-for="skin in skins"
            :key="skin.key"
            class="m-skin-pill"
            :class="{ active: currentSkin === skin.key }"
            :aria-pressed="currentSkin === skin.key"
            :style="{ '--pill-color': skin.hex }"
            @click="setSkin(skin.key)"
          >
            <span class="m-skin-dot" />
            <span>{{ skin.label }}</span>
          </button>
          <button class="m-skin-pill" @click="isDark = !isDark">
            {{ dark ? "切换浅色" : "切换深色" }}
          </button>
        </div>
        <pre class="m-bento-code"><code>{{ themeCode }}</code></pre>
      </div>

      <!-- 卡片 2：工程指标 -->
      <div class="m-bento-card">
        <div class="m-bento-title">生产级纯原生架构指标</div>
        <div class="m-bento-desc">专为微信小程序包体积与流畅度严控打造。</div>
        <div class="m-metrics-grid">
          <div class="m-metric-item">
            <div class="m-metric-num">{{ totalCount }}</div>
            <div class="m-metric-label">套组件（{{ nativeCount }} 个原生组件）</div>
          </div>
          <div class="m-metric-item">
            <div class="m-metric-num">{{ categoryCount }}</div>
            <div class="m-metric-label">组件分类</div>
          </div>
          <div class="m-metric-item">
            <div class="m-metric-num">0</div>
            <div class="m-metric-label">第三方运行时依赖</div>
          </div>
          <div class="m-metric-item">
            <div class="m-metric-num">strict</div>
            <div class="m-metric-label">TypeScript 严格检查</div>
          </div>
        </div>
        <div class="m-home-try">
          <button
            :disabled="loading"
            class="m-hero-btn is-primary"
            @click="tryLoading"
          >
            {{ loading ? "加载中…" : "体验加载状态" }}
          </button>
          <p role="status">{{ feedback }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
