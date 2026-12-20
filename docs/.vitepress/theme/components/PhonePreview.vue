<script setup lang="ts">
import { useData, withBase } from 'vitepress';
import { computed, onMounted, onUnmounted, provide, ref } from 'vue';

import { useDocTheme } from '../composables/useDocTheme';

import { DEMO_MAP } from '../demos';
import { type DemoToast, demoToastKey, demoScreenKey, demoOverlayKey } from '../demos/context';

const props = defineProps<{ demoId: string; title: string }>();
const { isDark } = useData();
const { getActiveSkin } = useDocTheme();
const skinStyle = computed(() => ({ '--m-primary-color': getActiveSkin().hex, '--m-primary-rgb': getActiveSkin().rgb.replaceAll(',', '') }));
// Keep the hydration render identical to SSR, then apply the persisted appearance.
const mounted = ref(false);
onMounted(() => { mounted.value = true; });
const activeDemo = computed(() => DEMO_MAP[props.demoId]);
const resetSeed = ref(0);
const screen = ref<HTMLElement>();
provide(demoScreenKey, screen);
const overlayOpen = ref(false);
provide(demoOverlayKey, overlayOpen);
const screenBody = ref<HTMLElement>();
const qrDialog = ref<HTMLDialogElement>();
const toast = ref<{ text: string; type: string }>();
let toastTimer: ReturnType<typeof setTimeout> | undefined;

const showToast: DemoToast = (text, type = 'info') => {
  clearTimeout(toastTimer);
  toast.value = { text, type };
  toastTimer = setTimeout(() => {
    toast.value = undefined;
  }, 1800);
};
provide(demoToastKey, showToast);
onUnmounted(() => clearTimeout(toastTimer));

function resetDemo() {
  resetSeed.value++;
  if (screenBody.value) screenBody.value.scrollTop = 0;
  showToast('已重置当前演示');
}
</script>

<template>
  <section class="mp-preview" :aria-label="`${title} 手机预览`">
    <div class="mp-utility-bar">
      <button
        class="mp-util-btn"
        type="button"
        :disabled="!activeDemo"
        @click="resetDemo"
      >
        <span class="m-icon-glyph m-icon-refresh-cw" aria-hidden="true" />
        重置演示
      </button>
      <button
        class="mp-util-btn"
        type="button"
        aria-haspopup="dialog"
        @click="qrDialog?.showModal()"
      >
        小程序码
      </button>
    </div>

    <div class="mp-phone-frame">
      <div
        ref="screen"
        class="mp-screen"
        :style="mounted ? skinStyle : undefined"
        :class="[mounted && isDark ? 'm-theme-dark' : 'm-theme-light', { 'm-demo-overlay-open': overlayOpen }]"
      >
        <div class="mp-statusbar" aria-hidden="true">
          <span>9:41</span><span class="mp-island" /><span>5G 100%</span>
        </div>
        <div class="mp-navbar">
          <span class="m-icon-glyph m-icon-chevron-left" aria-hidden="true" />
          <span class="mp-nav-title" :title="title">{{ title }}</span>
          <span class="mp-capsule" aria-hidden="true"
            ><span>•••</span><i /><span>⊙</span></span
          >
        </div>

        <div ref="screenBody" class="mp-body">
          <component :is="activeDemo" v-if="activeDemo" :key="resetSeed" />
          <div v-else class="mp-placeholder">
            <code>&lt;m-{{ demoId }}&gt;</code>
            <p>此组件的交互演示将在后续阶段提供。</p>
          </div>
        </div>

        <div class="mp-toast-layer" role="status">
          <span v-if="toast" class="mp-toast-pill" :data-type="toast.type">{{
            toast.text
          }}</span>
        </div>
        <div class="mp-home-bar" aria-hidden="true" />
      </div>
    </div>

    <dialog
      ref="qrDialog"
      class="mp-qr-dialog"
      aria-label="小程序码"
      @click.self="qrDialog?.close()"
    >
      <div class="mp-qr-card">
        <img :src="withBase('/logo.svg')" alt="" width="64" height="64" />
        <h2>小程序码</h2>
        <p>真机展台的小程序码将在发布后提供。</p>
        <button
          class="mp-util-btn"
          type="button"
          autofocus
          @click="qrDialog?.close()"
        >
          关闭
        </button>
      </div>
    </dialog>
  </section>
</template>
