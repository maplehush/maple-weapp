<script setup lang="ts">
import {
  computed,
  inject,
  nextTick,
  onMounted,
  onUnmounted,
  reactive,
  ref,
  watch,
} from "vue";
import {
  createListController,
  type MScrollLoadStatus,
} from "../../../../../src/common/utils/list-controller";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey);
let pageBody: HTMLElement | undefined;
function pageScroll(e: Event) {
  if (mode.value === "page") scroll(e);
}
interface Item {
  id: string;
  title: string;
}
interface Feed {
  pages: Item[][];
  skeleton: boolean;
  reloading: boolean;
  refreshing: boolean;
  empty: boolean;
  emptyPreset: string;
  loadStatus: MScrollLoadStatus;
  totalCount: number;
}
const scene = ref("viewport"),
  mode = ref("viewport"),
  preset = ref("normal"),
  revision = ref(0),
  active = ref(0),
  variant = ref("detailed"),
  showIcon = ref(true),
  showTime = ref(true),
  completeDuration = ref(450),
  auto = ref(true),
  enableLoadMore = ref(true),
  enableRefresh = ref(true),
  phase = ref("pulling"),
  distance = ref(0),
  lastUpdate = ref(""),
  banner = ref(""),
  top = ref(0),
  scrollers = ref<HTMLElement[]>([]);
const states = reactive<Feed[]>(
  [0, 1].map(() => ({
    pages: [],
    skeleton: false,
    reloading: false,
    refreshing: false,
    empty: false,
    emptyPreset: "empty",
    loadStatus: "idle",
    totalCount: 0,
  })),
);
const feed = computed(() => states[active.value]);
let alive = true,
  version = 0,
  started = 0,
  finishTimer: ReturnType<typeof setTimeout> | undefined,
  completeTimer: ReturnType<typeof setTimeout> | undefined,
  bannerTimer: ReturnType<typeof setTimeout> | undefined;
const controllers = [0, 1].map((tab) => {
  const failed = new Set<string>();
  return createListController<Item>({
    pageSize: 8,
    fetcher: async ({ page, pageSize }) => {
      const state = preset.value,
        key = revision.value + ":" + state + ":" + page;
      await new Promise((resolve) =>
        setTimeout(resolve, state === "skeleton" ? 1600 : 450),
      );
      if (
        ((state === "first-error" && page === 1) ||
          (state === "more-error" && page === 2)) &&
        !failed.has(key)
      ) {
        failed.add(key);
        throw new Error("演示失败");
      }
      if (state === "empty") return { items: [], hasMore: false };
      const total = state === "no-more" ? 5 : 27;
      return {
        items: Array.from(
          {
            length: Math.max(
              0,
              Math.min(pageSize, total - (page - 1) * pageSize),
            ),
          },
          (_, i) => ({
            id: tab + "-" + ((page - 1) * pageSize + i + 1),
            title: `${tab ? "收藏" : "推荐"} · 条目 ${(page - 1) * pageSize + i + 1}`,
          }),
        ),
        total,
      };
    },
    onPatch: (patch) => {
      for (const [key, value] of Object.entries(patch)) {
        const match = /^pages\[(\d+)\]$/.exec(key);
        if (match) states[tab].pages[Number(match[1])] = value as Item[];
        else Object.assign(states[tab], { [key]: value });
      }
    },
  });
});
function clearRefresh() {
  version++;
  clearTimeout(finishTimer);
  clearTimeout(completeTimer);
}
function stamp() {
  lastUpdate.value = new Date().toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
watch(
  () => feed.value.refreshing,
  (next) => {
    clearRefresh();
    const current = version;
    if (next) {
      started = Date.now();
      phase.value = "loading";
      distance.value = 64;
      return;
    }
    if (phase.value !== "loading") return;
    finishTimer = setTimeout(
      () => {
        if (!alive || current !== version) return;
        phase.value = "complete";
        stamp();
        banner.value = "刷新已结束";
        clearTimeout(bannerTimer);
        bannerTimer = setTimeout(() => {
          banner.value = "";
        }, 1400);
        completeTimer = setTimeout(() => {
          if (alive && current === version) {
            phase.value = "pulling";
            distance.value = 0;
          }
        }, completeDuration.value);
      },
      Math.max(0, 240 - (Date.now() - started)),
    );
  },
);
watch(active, async (index) => {
  clearRefresh();
  phase.value = feed.value.refreshing ? "loading" : "pulling";
  distance.value = feed.value.refreshing ? 64 : 0;
  await nextTick();
  if (active.value === index)
    top.value = scrollers.value[index]?.scrollTop || 0;
});
watch(scene, (value) => {
  mode.value = value === "embedded" ? "embedded" : "viewport";
  active.value = 0;
});
function scenario() {
  revision.value++;
  if (preset.value === "reload") {
    void controllers[active.value].reload();
    return;
  }
  controllers[active.value].reset();
  void controllers[active.value].init().then(() => {
    if (enableLoadMore.value && preset.value === "more-error")
      void controllers[active.value].loadMore();
  });
}
function cycleVariant() {
  const items = ["detailed", "arc", "dots"];
  variant.value = items[(items.indexOf(variant.value) + 1) % items.length];
}
const stateOptions = [
  { value: "normal", label: "正常分页" },
  { value: "skeleton", label: "首屏骨架" },
  { value: "empty", label: "空列表" },
  { value: "first-error", label: "首屏错误" },
  { value: "more-error", label: "触底错误" },
  { value: "no-more", label: "没有更多" },
  { value: "reload", label: "重载旧内容" },
];
function selectState(value: string) {
  preset.value = value;
  scenario();
}
function refresh() {
  if (!feed.value.refreshing) void controllers[active.value].refresh();
}
function load() {
  if (!enableLoadMore.value) return;
  if (feed.value.loadStatus === "error") void controllers[active.value].retry();
  else void controllers[active.value].loadMore();
}
function scroll(e: Event, index = active.value) {
  if (index !== active.value) return;
  const el = e.target as HTMLElement;
  top.value = el.scrollTop;
  if (enableLoadMore.value && auto.value && el.scrollHeight - el.scrollTop - el.clientHeight < 70)
    void controllers[active.value].loadMore();
}
function back() {
  (mode.value === "page" ? pageBody : scrollers.value[active.value])?.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}
let gesture: {
  y: number;
  index: number;
  el: HTMLElement;
  pointer?: number;
} | null = null;
function begin(y: number, el: HTMLElement, pointer?: number) {
  if (!enableRefresh.value) return;
  if (
    mode.value === "page" ||
    el.scrollTop > 0 ||
    feed.value.refreshing ||
    phase.value === "complete"
  )
    return;
  gesture = { y, index: active.value, el, pointer };
}
function pulling(y: number) {
  if (!gesture || gesture.index !== active.value) return;
  distance.value = Math.max(0, Math.min(100, (y - gesture.y) * 0.65));
  phase.value = distance.value >= 64 ? "ready" : "pulling";
}
function end(cancel = false) {
  if (!gesture) return;
  const saved = gesture;
  gesture = null;
  if (saved.pointer !== undefined && saved.el.hasPointerCapture(saved.pointer))
    saved.el.releasePointerCapture(saved.pointer);
  if (!cancel && distance.value >= 64) refresh();
  else {
    distance.value = 0;
    phase.value = "pulling";
  }
}
function pointerStart(e: PointerEvent) {
  if (e.pointerType !== "touch")
    begin(e.clientY, e.currentTarget as HTMLElement, e.pointerId);
}
function pointerMove(e: PointerEvent) {
  if (!gesture || e.pointerType === "touch") return;
  if (e.clientY - gesture.y > 6) {
    if (!gesture.el.hasPointerCapture(e.pointerId))
      gesture.el.setPointerCapture(e.pointerId);
    pulling(e.clientY);
    e.preventDefault();
  }
}
function touchStart(e: TouchEvent) {
  begin(e.touches[0].clientY, e.currentTarget as HTMLElement);
}
function touchMove(e: TouchEvent) {
  if (gesture && e.touches[0].clientY > gesture.y) {
    if (e.cancelable) e.preventDefault();
    pulling(e.touches[0].clientY);
  }
}
onMounted(() => {
  pageBody = screen?.value?.querySelector<HTMLElement>(".mp-body") || undefined;
  pageBody?.addEventListener("scroll", pageScroll, { passive: true });
  stamp();
  controllers.forEach((c) => void c.init());
});
onUnmounted(() => {
  pageBody?.removeEventListener("scroll", pageScroll);
  alive = false;
  clearRefresh();
  clearTimeout(bannerTimer);
  controllers.forEach((c) => c.dispose());
});
</script>
<template>
  <div class="sl-controls">
    <label
      >场景<select v-model="scene" aria-label="场景">
        <option value="viewport">全屏三段式</option>
        <option value="embedded">多 Tab 独立滚动</option>
        <option value="states">七态演练</option>
        <option value="header-offset">毛玻璃透底顶栏</option>
      </select></label
    ><label
      >布局<select v-model="mode" aria-label="布局">
        <option value="viewport">viewport</option>
        <option value="embedded">embedded</option>
        <option value="page">page</option>
      </select></label
    ><label
      >刷新风格<select v-model="variant" aria-label="刷新风格">
        <option>detailed</option>
        <option>arc</option>
        <option>dots</option>
      </select></label
    ><label><input v-model="enableRefresh" type="checkbox" />下拉刷新</label>
    <label><input v-model="enableLoadMore" type="checkbox" />上拉分页（关闭后仅刷新）</label>
    <label><input v-model="auto" type="checkbox" :disabled="!enableLoadMore" />自动触底</label
    ><label
      >完成停留<select v-model.number="completeDuration" aria-label="完成停留">
        <option :value="450">450ms</option>
        <option :value="0">0ms</option>
      </select></label
    >
  </div>
  <label v-if="scene === 'states'" class="mp-cell"
    >演练状态<select v-model="preset" aria-label="演练状态" @change="scenario">
      <option value="normal">正常分页</option>
      <option value="skeleton">首屏骨架</option>
      <option value="empty">空列表</option>
      <option value="first-error">首屏错误</option>
      <option value="more-error">触底错误</option>
      <option value="no-more">没有更多</option>
      <option value="reload">重载旧内容</option>
    </select></label
  >
  <div class="sl-toolbar">
    <div v-if="scene === 'states'" class="sl-state-grid">
      <button
        v-for="item in stateOptions"
        :key="item.value"
        type="button"
        :aria-pressed="preset === item.value"
        @click="selectState(item.value)"
      >
        {{ item.label }}
      </button>
    </div>
    <div class="sl-switch-row">
      <label class="sl-switch-cell"
        ><span>完成对勾</span
        ><input v-model="showIcon" type="checkbox" /></label
      ><label class="sl-switch-cell"
        ><span>更新时间</span><input v-model="showTime" type="checkbox"
      /></label>
    </div>
    <div class="sl-action-grid">
      <button type="button" @click="cycleVariant">风格：{{ variant }}</button
      ><button
        type="button"
        @click="completeDuration = completeDuration ? 0 : 450"
      >
        停留 {{ completeDuration }}ms</button
      ><button type="button" @click="refresh">立即刷新</button>
    </div>
  </div>
  <div
    class="sl-shell"
    :class="{
      'sl-page': mode === 'page',
      'sl-glass': scene === 'header-offset',
    }"
  >
    <header class="sl-header">
      <strong title="双击标题回顶" @dblclick="back">PagingList 分页列表</strong
      ><button type="button" @click.stop="refresh">刷新当前列表</button>
    </header>
    <div v-if="scene === 'embedded'" class="sl-tabs">
      <button
        v-for="(label, index) in ['推荐', '收藏']"
        :key="label"
        type="button"
        :aria-pressed="active === index"
        @click="active = index"
      >
        {{ label }}
      </button>
    </div>
    <div v-if="banner" class="sl-banner" role="status">{{ banner }}</div>
    <div class="sl-main">
      <div
        v-if="scene === 'header-offset' && mode !== 'page'"
        class="m-paging-list__float-refresher"
        :class="[
          'm-paging-list__refresher--' + variant,
          'm-paging-list__refresher--' + phase,
          {
            'm-paging-list__float-refresher--show':
              distance > 8 || phase === 'loading' || phase === 'complete',
          },
        ]"
        style="top: 50px"
      >
        <div class="m-paging-list__refresher-inner">
          <template v-if="variant === 'detailed'"
            ><div
              v-if="!(phase === 'complete' && !showIcon)"
              class="m-paging-list__stage"
            >
              <div class="m-paging-list__layer m-paging-list__layer--arrow">
                <div class="m-paging-list__arrow" />
              </div>
              <div class="m-paging-list__layer m-paging-list__layer--spinner">
                <div class="m-paging-list__spinner" />
              </div>
              <div
                v-if="showIcon"
                class="m-paging-list__layer m-paging-list__layer--check"
              >
                <div class="m-paging-list__check" />
              </div>
            </div>
            <div class="m-paging-list__meta">
              <span class="m-paging-list__status-text">{{
                phase === "ready"
                  ? "松开立即刷新"
                  : phase === "loading"
                    ? "正在刷新..."
                    : phase === "complete"
                      ? "刷新成功"
                      : "下拉刷新"
              }}</span><small v-if="showTime" class="m-paging-list__time-text"
                >上次更新 {{ lastUpdate }}</small
              >
            </div></template
          >
          <template v-else-if="variant === 'arc'"
            ><div class="m-paging-list__stage">
              <div class="m-paging-list__layer m-paging-list__layer--arrow">
                <div class="m-paging-list__arc" />
              </div>
              <div class="m-paging-list__layer m-paging-list__layer--spinner">
                <div class="m-paging-list__spinner" />
              </div>
              <div
                v-if="showIcon"
                class="m-paging-list__layer m-paging-list__layer--check"
              >
                <div class="m-paging-list__check" />
              </div>
            </div>
            <span class="m-paging-list__status-text">{{
              phase === "ready"
                ? "松开立即刷新"
                : phase === "loading"
                  ? "正在刷新..."
                  : phase === "complete"
                    ? "刷新成功"
                    : "下拉刷新"
            }}</span></template
          >
          <template v-else
            ><div
              v-if="phase === 'complete' && showIcon"
              class="m-paging-list__check"
            />
            <div v-else class="m-paging-list__dots">
              <i v-for="n in 3" :key="n" class="m-paging-list__dot" />
            </div>
            <span class="m-paging-list__status-text">{{
              phase === "ready"
                ? "松开立即刷新"
                : phase === "loading"
                  ? "正在刷新..."
                  : phase === "complete"
                    ? "刷新成功"
                    : "下拉刷新"
            }}</span></template
          >
        </div>
      </div>

      <div
        v-for="(state, index) in states"
        v-show="active === index"
        :key="index"
        class="sl-scroller"
        :ref="
          (el) => {
            if (el) scrollers[index] = el as HTMLElement;
          }
        "
        @scroll="(e) => scroll(e, index)"
        @pointerdown="pointerStart"
        @pointermove="pointerMove"
        @pointerup="() => end()"
        @pointercancel="() => end(true)"
        @touchstart.passive="touchStart"
        @touchmove="touchMove"
        @touchend="() => end()"
        @touchcancel="() => end(true)"
      >
        <div
          class="sl-pull-space"
          :style="{ height: (scene === 'header-offset' ? 0 : distance) + 'px' }"
        >
          <div
            v-if="scene !== 'header-offset'"
            class="m-paging-list__refresher"
            :class="[
              'm-paging-list__refresher--' + variant,
              'm-paging-list__refresher--' + phase,
            ]"
            style="height: 64px"
          >
            <div class="m-paging-list__refresher-inner">
              <template v-if="variant === 'detailed'"
                ><div
                  v-if="!(phase === 'complete' && !showIcon)"
                  class="m-paging-list__stage"
                >
                  <div class="m-paging-list__layer m-paging-list__layer--arrow">
                    <div class="m-paging-list__arrow" />
                  </div>
                  <div
                    class="m-paging-list__layer m-paging-list__layer--spinner"
                  >
                    <div class="m-paging-list__spinner" />
                  </div>
                  <div
                    v-if="showIcon"
                    class="m-paging-list__layer m-paging-list__layer--check"
                  >
                    <div class="m-paging-list__check" />
                  </div>
                </div>
                <div class="m-paging-list__meta">
                  <span class="m-paging-list__status-text">{{
                    phase === "ready"
                      ? "松开立即刷新"
                      : phase === "loading"
                        ? "正在刷新..."
                        : phase === "complete"
                          ? "刷新成功"
                          : "下拉刷新"
                  }}</span><small
                    v-if="showTime"
                    class="m-paging-list__time-text"
                    >上次更新 {{ lastUpdate }}</small
                  >
                </div></template
              >
              <template v-else-if="variant === 'arc'"
                ><div class="m-paging-list__stage">
                  <div class="m-paging-list__layer m-paging-list__layer--arrow">
                    <div class="m-paging-list__arc" />
                  </div>
                  <div
                    class="m-paging-list__layer m-paging-list__layer--spinner"
                  >
                    <div class="m-paging-list__spinner" />
                  </div>
                  <div
                    v-if="showIcon"
                    class="m-paging-list__layer m-paging-list__layer--check"
                  >
                    <div class="m-paging-list__check" />
                  </div>
                </div>
                <span class="m-paging-list__status-text">{{
                  phase === "ready"
                    ? "松开立即刷新"
                    : phase === "loading"
                      ? "正在刷新..."
                      : phase === "complete"
                        ? "刷新成功"
                        : "下拉刷新"
                }}</span></template
              >
              <template v-else
                ><div
                  v-if="phase === 'complete' && showIcon"
                  class="m-paging-list__check"
                />
                <div v-else class="m-paging-list__dots">
                  <i v-for="n in 3" :key="n" class="m-paging-list__dot" />
                </div>
                <span class="m-paging-list__status-text">{{
                  phase === "ready"
                    ? "松开立即刷新"
                    : phase === "loading"
                      ? "正在刷新..."
                      : phase === "complete"
                        ? "刷新成功"
                        : "下拉刷新"
                }}</span></template
              >
            </div>
          </div>
        </div>
        <div v-if="state.reloading" class="m-paging-list__reloading-bar" />
        <div
          v-if="state.skeleton"
          class="sl-skeleton"
          role="status"
          aria-label="首屏骨架"
        >
          <div v-for="n in 5" :key="n" />
        </div>
        <div v-else-if="state.empty" class="sl-empty">
          <i
            :class="[
              'm-icon-glyph',
              state.emptyPreset === 'error'
                ? 'm-icon-circle-alert'
                : 'm-icon-inbox',
            ]"
            aria-hidden="true"
          /><strong>{{
            state.emptyPreset === "error" ? "加载失败" : "暂无数据"
          }}</strong
          ><button
            type="button"
            class="mp-btn mp-btn--primary"
            @click="controllers[index].retry()"
          >
            重新加载
          </button>
        </div>
        <div
          v-else
          class="sl-list"
          :class="{ 'sl-reloading': state.reloading }"
        >
          <div
            v-for="(chunk, pageIndex) in state.pages"
            :key="pageIndex"
            class="sl-chunk"
          >
            <div v-for="item in chunk" :key="item.id" class="sl-row">
              {{ item.title }}
            </div>
          </div>
          <button
            v-if="enableLoadMore"
            class="sl-load"
            type="button"
            :disabled="
              state.loadStatus === 'loading' ||
              state.loadStatus === 'no-more' ||
              state.reloading ||
              state.refreshing
            "
            @click="load"
          >
            {{
              state.loadStatus === "error"
                ? "加载失败，点击重试"
                : state.loadStatus === "no-more"
                  ? "已经到底啦"
                  : state.loadStatus === "loading"
                    ? "正在加载更多..."
                    : "加载更多"
            }}
          </button>
        </div>
      </div>
      <button
        v-if="top >= 180 && mode !== 'page'"
        class="sl-back"
        type="button"
        aria-label="回到顶部"
        @click="back"
      >
        <i class="m-icon-glyph m-icon-arrow-up" aria-hidden="true" />
      </button>
    </div>
    <footer class="sl-footer">
      已加载 {{ feed.totalCount }} 条 · {{ enableLoadMore ? mode : "仅下拉刷新（分页已关闭）" }}
    </footer>
  </div>
  <Teleport v-if="screen && mode === 'page' && top >= 180" :to="screen"
    ><button class="sl-back" type="button" aria-label="回到顶部" @click="back">
      <i class="m-icon-glyph m-icon-arrow-up" aria-hidden="true" /></button
  ></Teleport>
  <p class="sl-hint">
    按需开启下拉刷新和上拉分页；关闭分页后不展示加载更多。page 使用外层页面滚动；H5
    手势为交互模拟。
  </p>
</template>

<style scoped lang="scss">
@keyframes m-paging-list-spin {
  from {
    transform: rotate(0deg);
  }

  to {
    transform: rotate(360deg);
  }
}

@keyframes m-paging-list-dot {
  0%,
  80%,
  100% {
    transform: scale(0.65);
    opacity: 0.35;
  }

  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.m-paging-list {
  display: flex;
  flex-direction: column;
  width: 100%;
  box-sizing: border-box;
  background-color: var(--m-paging-list-bg, var(--m-bg-page, #f5f7fa));
  color: var(--m-text-primary, #1f1f1f);

  &--viewport {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
  }

  &--embedded {
    position: relative;
    height: 100%;
    min-height: 0;
    overflow: hidden;
  }

  &--page {
    position: relative;
    min-height: 100%;
  }

  &__header,
  &__footer {
    flex-shrink: 0;
    width: 100%;
    box-sizing: border-box;
    z-index: 2;
  }

  /* iOS 关键修复：父容器 flex: 1 + position: relative，子 scroll-view 绝对定位撑满 */
  &__main {
    position: relative;
    flex: 1;
    min-height: 0;
    width: 100%;
    overflow: hidden;
  }

  &__scroll {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }

  &__content {
    width: 100%;
    box-sizing: border-box;
    transition: opacity 0.2s ease;

    &--reloading {
      opacity: 0.52;
      pointer-events: none;
    }
  }

  /* 顶部刷新结果轻提示条 */
  &__banner {
    position: absolute;
    top: 8px;
    left: 50%;
    z-index: 10;
    transform: translate(-50%, -12px);
    opacity: 0;
    pointer-events: none;
    padding: 5px 14px;
    border-radius: 499.5px;
    background-color: var(
      --m-paging-list-banner-bg,
      var(--m-primary-color, #2563eb)
    );
    color: #fff;
    font-size: 12px;
    font-weight: 500;
    line-height: 1.4;
    white-space: nowrap;
    box-shadow: 0 4px 12px rgb(0 0 0 / 12%);
    transition:
      transform 0.26s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.22s ease;

    &--active {
      transform: translate(-50%, 0);
      opacity: 1;
    }
  }

  &__banner-text {
    display: inline-block;
  }

  /* 下拉刷新头 */
  &__refresher {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--m-paging-list-text-color, var(--m-text-secondary, #8c8c8c));
  }

  &__refresher-inner {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    padding: 0 12px;
  }

  /* 常驻分层图标舞台（杜绝切换闪烁） */
  &__stage {
    position: relative;
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &__layer {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transform: scale(0.76);
    transition:
      opacity 0.2s ease,
      transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &__refresher--pulling &__layer--arrow,
  &__refresher--ready &__layer--arrow {
    opacity: 1;
    transform: scale(1);
  }

  &__refresher--loading &__layer--spinner {
    opacity: 1;
    transform: scale(1);
  }

  &__refresher--complete &__layer--check {
    opacity: 1;
    transform: scale(1);
  }

  /* 纯 CSS 向下箭头（过阈值丝滑翻转 180deg） */
  &__arrow {
    position: relative;
    width: 12px;
    height: 14px;
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);

    &::before {
      content: "";
      position: absolute;
      top: 1px;
      left: 50%;
      width: 1.5px;
      height: 11px;
      margin-left: -0.75px;
      border-radius: 1px;
      background-color: currentcolor;
    }

    &::after {
      content: "";
      position: absolute;
      bottom: 1.5px;
      left: 50%;
      width: 6px;
      height: 6px;
      margin-left: -3px;
      border-right: 1.5px solid currentcolor;
      border-bottom: 1.5px solid currentcolor;
      box-sizing: border-box;
      transform: rotate(45deg);
    }
  }

  &__refresher--ready &__arrow {
    color: var(--m-paging-list-active-color, var(--m-primary-color, #2563eb));
    transform: rotate(180deg);
  }

  /* 纯 CSS 极简圆弧（arc 风格） */
  &__arc {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1.5px solid rgb(127 127 127 / 20%);
    border-top-color: var(
      --m-paging-list-active-color,
      var(--m-primary-color, #2563eb)
    );
    box-sizing: border-box;
    transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &__refresher--ready &__arc {
    transform: rotate(180deg);
  }

  /* 纯 CSS 旋转环 */
  &__spinner {
    width: 16px;
    height: 16px;
    border-radius: 50%;
    border: 1.5px solid rgb(127 127 127 / 18%);
    border-top-color: var(
      --m-paging-list-active-color,
      var(--m-primary-color, #2563eb)
    );
    box-sizing: border-box;
    animation: none;
  }

  /* 纯 CSS 主题主色对勾（iOS 100% 锐利，自动跟随换肤） */
  &__check {
    position: relative;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    border: 1.5px solid
      var(--m-paging-list-complete-color, var(--m-primary-color, #2563eb));
    color: var(--m-paging-list-complete-color, var(--m-primary-color, #2563eb));
    box-sizing: border-box;

    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 7px;
      height: 4px;
      margin-left: -3.5px;
      margin-top: -3px;
      border-left: 1.5px solid currentcolor;
      border-bottom: 1.5px solid currentcolor;
      box-sizing: border-box;
      transform: rotate(-45deg);
    }
  }

  /* dots 风格三点 */
  &__dots {
    display: inline-flex;
    align-items: center;
    gap: 4px;
  }

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: var(
      --m-paging-list-active-color,
      var(--m-primary-color, #2563eb)
    );
    opacity: 0.45;
  }

  &__refresher--ready &__dot {
    opacity: 0.85;
  }

  &__refresher--loading &__dot {
    animation: m-paging-list-dot 1.1s ease-in-out infinite;

    &:nth-child(2) {
      animation-delay: 0.16s;
    }

    &:nth-child(3) {
      animation-delay: 0.32s;
    }
  }

  &__meta {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 2px;
  }

  &__status-text {
    font-size: 13px;
    font-weight: 500;
    line-height: 1.3;
    color: var(--m-paging-list-text-color, var(--m-text-secondary, #595959));
  }

  &__refresher--ready &__status-text,
  &__refresher--complete &__status-text {
    color: var(--m-paging-list-active-color, var(--m-primary-color, #2563eb));
  }

  &__time-text {
    font-size: 11px;
    line-height: 1.25;
    color: var(--m-text-placeholder, #9ca3af);
  }

  &__load-more {
    width: 100%;
    padding: 4px 0 12px;
    box-sizing: border-box;
  }

  &__back-top {
    position: absolute;
    right: 14px;
    bottom: 14px;
    z-index: 8;
  }
}

.m-paging-list__refresher--loading .m-paging-list__spinner {
  animation: m-paging-list-spin 0.8s linear infinite;
}
.m-paging-list--page .m-paging-list__main {
  flex: none;
  overflow: visible;
}

.sl-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  font-size: 11px;
  margin-bottom: 16px;
}
.sl-shell {
  position: relative;
  height: 440px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--m-border-color);
  border-radius: 12px;
  background: var(--m-bg-page);
}
.sl-header,
.sl-footer {
  flex: none;
  padding: 12px;
  background: var(--m-bg-container);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
}
.sl-header button {
  color: var(--m-primary-color);
  font-size: 11px;
}
.sl-footer {
  font-size: 11px;
  justify-content: center;
}
.sl-tabs {
  display: flex;
  flex: none;
  background: var(--m-bg-container);
}
.sl-tabs button {
  flex: 1;
  padding: 10px;
  font-size: 12px;
}
.sl-tabs [aria-pressed="true"] {
  color: var(--m-primary-color);
  font-weight: 600;
}
.sl-scroller {
  position: relative;
  overflow: auto;
  flex: 1;
  min-height: 0;
  overscroll-behavior: contain;
}
.sl-pull-space {
  overflow: hidden;
  flex: none;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  transition: height 160ms ease;
}
.m-paging-list__refresher {
  height: 64px;
  flex: none;
  gap: 9px;
  font-size: 12px;
}
.m-paging-list__layer i {
  font-size: 18px;
}
.sl-row {
  margin: 8px 12px;
  padding: 20px 12px;
  background: var(--m-bg-container);
  border-radius: 8px;
  font-size: 13px;
}
.sl-reloading {
  opacity: 0.55;
  pointer-events: none;
}
.sl-load {
  width: 100%;
  padding: 22px 10px;
  font-size: 12px;
  color: var(--m-text-secondary);
}
.sl-load:disabled {
  opacity: 0.7;
}
.sl-empty {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 14px;
  padding: 60px 12px;
  font-size: 13px;
}
.sl-empty i {
  font-size: 42px;
  color: var(--m-text-placeholder);
}
.sl-skeleton {
  padding: 14px;
}
.sl-skeleton div {
  height: 56px;
  border-radius: 8px;
  margin-bottom: 12px;
  background: var(--m-fill-color-2);
  animation: m-paging-list-dot 1s infinite;
}
.sl-back {
  position: absolute;
  right: 14px;
  bottom: 55px;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  background: var(--m-primary-color);
  color: #fff;
  box-shadow: 0 2px 8px #0002;
}
.sl-banner {
  position: absolute;
  z-index: 25;
  left: 50%;
  top: 46px;
  transform: translateX(-50%);
  background: var(--m-primary-color);
  color: #fff;
  border-radius: 20px;
  padding: 6px 12px;
  font-size: 12px;
  white-space: nowrap;
}
.sl-hint {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin-top: 12px;
}
.sl-page {
  height: auto;
  overflow: visible;
}
.sl-page .sl-scroller {
  flex: none;
  overflow: visible;
}
.sl-page .sl-header,
.sl-page .sl-footer {
  position: static;
}
.sl-glass .sl-header {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 20;
  background: color-mix(in srgb, var(--m-bg-container) 72%, transparent);
  backdrop-filter: blur(12px);
}
.sl-glass .sl-scroller {
  padding-top: 40px;
}

.m-paging-list__refresher--loading .m-paging-list__spinner {
  animation: m-sl-spin 0.78s linear infinite;
}

.sl-page .sl-pull-space {
  display: none;
}

.sl-main {
  position: relative;
  flex: 1;
  min-height: 0;
  overflow: hidden;
}
.sl-scroller {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
}
.sl-page .sl-main {
  flex: none;
  overflow: visible;
}
.sl-page .sl-scroller {
  position: relative;
  inset: auto;
  height: auto;
}
.m-paging-list__reloading-bar {
  position: sticky;
  top: 0;
  height: 2px;
  background: var(--m-primary-color);
  z-index: 4;
}

.m-paging-list {
  /* 毛玻璃透底模式悬浮刷新胶囊 */
  &__float-refresher {
    position: absolute;
    left: 50%;
    z-index: 9;
    padding: 6px 14px;
    border-radius: 499.5px;
    background-color: var(--m-bg-glass, rgb(255 255 255 / 88%));
    backdrop-filter: blur(16px);
    border: 0.5px solid var(--m-border-color, rgb(0 0 0 / 8%));
    box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
    pointer-events: none;
    opacity: 0;
    transform: translate(-50%, -10px) scale(0.92);
    transition:
      transform 0.24s cubic-bezier(0.22, 1, 0.36, 1),
      opacity 0.2s ease;

    &--show {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }
  }
}
.sl-toolbar {
  padding: 10px 12px;
  background-color: var(--m-bg-container, #fff);
  border-bottom: 0.5px solid var(--m-border-color, #ebeef5);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.sl-state-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 6px;
  padding-bottom: 8px;
  border-bottom: 0.5px dashed var(--m-border-color, #ebeef5);
}

.sl-switch-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
}

.sl-switch-cell {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 10px;
  border-radius: 7px;
  background-color: var(--m-fill-color-1, #f5f7fa);
  box-sizing: border-box;

  &__label {
    font-size: 12px;
    font-weight: 500;
    line-height: 1;
    color: var(--m-text-primary, #1f1f1f);
  }
}

.sl-action-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 7px;
}

.sl-grid-btn {
  padding: 0 5px !important;
  font-size: 11px !important;
}

.sl-toolbar {
  margin: 12px 0;
}
.sl-state-grid button,
.sl-action-grid button {
  min-width: 0;
  padding: 7px 3px;
  border: 1px solid var(--m-border-color);
  border-radius: 6px;
  font-size: 11px;
  line-height: 1.5;
}
.sl-state-grid [aria-pressed="true"],
.sl-action-grid button:last-child {
  background: var(--m-primary-color);
  color: #fff;
  border-color: var(--m-primary-color);
}
.sl-switch-cell {
  gap: 8px;
  font-size: 12px;
}
.sl-switch-cell input {
  margin: 0;
}
.sl-glass .sl-banner {
  top: 112px;
}
.m-paging-list__float-refresher {
  white-space: nowrap;
}

.sl-header {
  height: 40px;
  box-sizing: border-box;
  padding: 8px 12px;
}
</style>
