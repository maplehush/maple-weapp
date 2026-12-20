<script setup lang="ts">
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  useId,
  watch,
} from "vue";
import { useData, useRoute, withBase } from "vitepress";
import { useDemoBridge } from "../composables/useDemoBridge";
import { useDocTheme } from "../composables/useDocTheme";
import { demoRegistry } from "../demos";
import {
  demoOverlayKey,
  demoScreenKey,
  demoToastKey,
  type DemoToast,
} from "../demos/context";

const props = defineProps<{ demoId?: string; title?: string }>();
const route = useRoute();
const { frontmatter, isDark, theme } = useData();
const { getActiveSkin } = useDocTheme();
const { onLocateInPhone } = useDemoBridge();
const mounted = ref(false);
const scrollRef = ref<HTMLElement>();
const screen = ref<HTMLElement>();
const overlayOpen = ref(false);
provide(demoScreenKey, screen);
provide(demoOverlayKey, overlayOpen);
const toast = ref<{ text: string; type: string }>();
let toastTimer: ReturnType<typeof setTimeout> | undefined;
let refreshTimer: ReturnType<typeof setTimeout> | undefined;
let pulseTimer: ReturnType<typeof setTimeout> | undefined;
let pulseTarget: HTMLElement | undefined;
const showToast: DemoToast = (text, type = "info") => {
  clearTimeout(toastTimer);
  toast.value = { text, type };
  toastTimer = setTimeout(() => {
    toast.value = undefined;
  }, 1800);
};
provide(demoToastKey, showToast);
const qrOpen = ref(false);
const qrId = useId();
const qrWrapRef = ref<HTMLElement>();
const reloading = ref(false);
const reloadKey = ref(0);
const slug = computed(
  () =>
    props.demoId ||
    String(
      frontmatter.value.demoId ||
        route.path
          .replace(/\.html$/, "")
          .replace(/\/$/, "")
          .split("/")
          .pop() ||
        "",
    ),
);
const currentDemo = computed(() => demoRegistry[slug.value] || null);
const routeLabel = computed(
  () => `/pages/detail/index?comp=${slug.value || "button"}`,
);
const navTitle = computed(
  () => props.title || frontmatter.value.title || slug.value || "maple-weapp",
);
const qrSrc = computed(
  () => (theme.value as { miniProgramQr?: string }).miniProgramQr || "",
);
const skinStyle = computed(() => ({
  "--m-primary-color": getActiveSkin().hex,
  "--m-primary-rgb": getActiveSkin().rgb.replaceAll(",", ""),
}));
function resetVisuals() {
  clearTimeout(toastTimer);
  clearTimeout(pulseTimer);
  pulseTarget?.classList.remove("m-sim-locate-pulse");
  pulseTarget = undefined;
  toast.value = undefined;
  overlayOpen.value = false;
  if (scrollRef.value) scrollRef.value.scrollTop = 0;
}
function refreshSim() {
  resetVisuals();
  reloading.value = true;
  reloadKey.value++;
  clearTimeout(refreshTimer);
  refreshTimer = setTimeout(() => {
    reloading.value = false;
  }, 220);
}
function handleOutsideClick(event: MouseEvent) {
  if (!qrWrapRef.value?.contains(event.target as Node)) qrOpen.value = false;
}
let unsubLocate: (() => void) | undefined;
onMounted(() => {
  mounted.value = true;
  document.addEventListener("click", handleOutsideClick);
  unsubLocate = onLocateInPhone((targetId) => {
    const scroller = scrollRef.value;
    if (!scroller || !scroller.getClientRects().length) return;
    // Compare attributes directly, so arbitrary IDs cannot break CSS selectors.
    const target = Array.from(
      scroller.querySelectorAll<HTMLElement>("[id], [data-demo]"),
    ).find(
      (element) =>
        element.id === `demo-${targetId}` || element.dataset.demo === targetId,
    );
    if (!target) return;
    clearTimeout(pulseTimer);
    pulseTarget?.classList.remove("m-sim-locate-pulse");
    pulseTarget = target;
    scroller.scrollTo({
      top: Math.max(
        0,
        scroller.scrollTop +
          target.getBoundingClientRect().top -
          scroller.getBoundingClientRect().top -
          12,
      ),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    target.classList.remove("m-sim-locate-pulse");
    void target.offsetWidth;
    target.classList.add("m-sim-locate-pulse");
    pulseTimer = setTimeout(
      () => target.classList.remove("m-sim-locate-pulse"),
      1200,
    );
  });
});
onBeforeUnmount(() => {
  document.removeEventListener("click", handleOutsideClick);
  unsubLocate?.();
  clearTimeout(refreshTimer);
  resetVisuals();
});
watch(
  () => route.path,
  () => {
    qrOpen.value = false;
    nextTick(resetVisuals);
  },
);
</script>

<template>
  <div class="m-sim-shell">
    <!-- 顶部精简微工具条（仅路由 + 刷新 + 扫码体验，无外站预览） -->
    <div
      ref="qrWrapRef"
      class="m-sim-toolbar"
      @keydown.esc.stop="qrOpen = false"
    >
      <div class="m-sim-route" :title="routeLabel">
        <span
          class="m-sim-dot"
          :style="{ backgroundColor: getActiveSkin().hex }"
        />
        <span class="m-sim-route-text">{{ routeLabel }}</span>
      </div>

      <div class="m-sim-actions">
        <button
          class="m-sim-tool-btn"
          title="刷新模拟器"
          aria-label="刷新模拟器"
          @click="refreshSim"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
        </button>

        <button
          class="m-sim-tool-btn"
          :class="{ active: qrOpen }"
          title="微信扫码真机体验"
          aria-label="微信扫码真机体验"
          :aria-expanded="qrOpen"
          :aria-controls="qrId"
          @click="qrOpen = !qrOpen"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <rect width="5" height="5" x="3" y="3" rx="1" />
            <rect width="5" height="5" x="16" y="3" rx="1" />
            <rect width="5" height="5" x="3" y="16" rx="1" />
            <path
              d="M21 16h-3a2 2 0 0 0-2 2v3M21 21v.01M12 7v3a2 2 0 0 1-2 2H7"
            />
          </svg>
        </button>
      </div>

      <!-- 真机小程序码浮层 -->
      <Transition name="m-pop">
        <div
          v-if="qrOpen"
          :id="qrId"
          class="m-sim-qr-pop"
          role="region"
          aria-label="小程序真机体验"
        >
          <div class="m-sim-qr-box">
            <!-- 可替换为真实小程序码图片 <img src="/mp-qrcode.png" alt="小程序码" /> -->
            <img
              v-if="qrSrc"
              :src="withBase(qrSrc)"
              alt="maple-weapp 小程序码"
              width="136"
              height="136"
            />
            <div v-else class="m-sim-qr-placeholder">真实小程序码待发布</div>
          </div>
          <div class="m-sim-qr-title">微信扫码真机体验</div>
          <div class="m-sim-qr-sub">maple-weapp 组件展台</div>
        </div>
      </Transition>
    </div>

    <!-- 灵动岛 iPhone 外框 -->
    <div class="m-iphone-frame">
      <div
        class="m-iphone-screen mp-screen"
        :style="mounted ? skinStyle : undefined"
        :class="[
          mounted && isDark ? 'm-theme-dark is-dark' : 'm-theme-light',
          { 'm-demo-overlay-open': overlayOpen },
        ]"
      >
        <!-- iOS 状态栏 + 灵动岛 -->
        <div class="m-ios-bar">
          <span class="m-ios-time">18:48</span>
          <div class="m-dynamic-island" />
          <div class="m-ios-signal">5G</div>
        </div>

        <!-- 仿真微信小程序导航栏（含右上角全圆角胶囊） -->
        <div class="m-wx-navbar">
          <div class="m-wx-back" aria-hidden="true">‹</div>
          <div class="m-wx-title">{{ navTitle }}</div>
          <div class="m-wx-capsule" aria-hidden="true">
            <div class="m-wx-dots">
              <span class="m-wx-dot" />
              <span class="m-wx-dot is-lg" />
              <span class="m-wx-dot" />
            </div>
            <span class="m-wx-sep" />
            <div class="m-wx-target"><span class="m-wx-core" /></div>
          </div>
        </div>

        <!-- 手机视口容器（position: relative; overflow: hidden; 严格锁死弹层） -->
        <div ref="screen" class="m-phone-viewport">
          <div
            ref="scrollRef"
            class="m-phone-scroll mp-body"
            :class="{ 'is-reloading': reloading }"
          >
            <component
              :is="currentDemo"
              v-if="currentDemo"
              :key="`${slug}-${reloadKey}`"
            />
            <div v-else class="m-phone-fallback">
              <div class="m-phone-fallback-title">{{ navTitle }}</div>
              <div class="m-phone-fallback-sub">该组件暂无独立交互演示。</div>
            </div>
          </div>
          <div class="mp-toast-layer m-sim-toast" role="status">
            <span v-if="toast" class="mp-toast-pill" :data-type="toast.type">{{
              toast.text
            }}</span>
          </div>
        </div>

        <div class="m-home-bar"><span /></div>
      </div>
    </div>
  </div>
</template>
