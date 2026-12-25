<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue';
import {
  createListController,
  type MScrollLoadStatus,
} from '../../../../../src/common/utils/list-controller';
const props = defineProps<{ refreshOnly?: boolean; empty?: boolean }>();
interface Item {
  id: number;
  title: string;
}
const feed = reactive({
  list: [] as Item[],
  skeleton: true,
  refreshing: false,
  empty: false,
  loadStatus: 'idle' as MScrollLoadStatus,
  totalCount: 0,
});
const dashboardRevision = ref(0);
const updated = ref(''),
  distance = ref(0),
  scroller = ref<HTMLElement>();
let origin: number | undefined;
let revision = 0;
const controller = createListController<Item>({
  chunked: false,
  pageSize: 6,
  fetcher: async ({ page, pageSize }) => {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      items: props.empty
        ? []
        : Array.from(
            { length: Math.min(pageSize, 18 - (page - 1) * pageSize) },
            (_, i) => ({
              id: (page - 1) * pageSize + i + 1,
              title: `${revision ? '刷新后 · ' : ''}列表项目 ${(page - 1) * pageSize + i + 1}`,
            }),
          ),
      total: props.empty ? 0 : 18,
    };
  },
  onPatch: (patch) => Object.assign(feed, patch),
});
async function refresh() {
  if (feed.refreshing || feed.skeleton) return;
  revision++;
  await controller.refresh();
  dashboardRevision.value = revision;
  updated.value = '更新于 ' + new Date().toLocaleTimeString();
}
function more() {
  if (!props.refreshOnly && !feed.skeleton && !feed.refreshing)
    void controller.loadMore();
}
function scroll(e: Event) {
  const el = e.target as HTMLElement;
  if (el.scrollHeight - el.scrollTop - el.clientHeight < 35) more();
}
function down(e: PointerEvent) {
  if (e.button !== 0 || (scroller.value?.scrollTop || 0) > 0 || feed.refreshing) return;
  origin = e.clientY;
}
function move(e: PointerEvent) {
  if (origin === undefined) return;
  distance.value = Math.max(0, Math.min(95, (e.clientY - origin) * 0.55));
  if (distance.value > 0) {
    e.preventDefault();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }
}
function up() {
  origin = undefined;
  const ready = distance.value >= 48;
  distance.value = 0;
  if (ready) void refresh();
}
onMounted(() => void controller.init());
onUnmounted(() => controller.dispose());
</script>
<template>
  <div class="paging-preview">
    <div class="paging-tools">
      <button
        type="button"
        class="mp-btn mp-btn--primary mp-btn--sm"
        :disabled="feed.refreshing || feed.skeleton"
        @click="refresh"
      >
        {{ feed.refreshing ? '正在刷新…' : '模拟刷新' }}</button><button
        v-if="!refreshOnly"
        type="button"
        class="mp-btn mp-btn--default mp-btn--sm"
        :disabled="
          feed.skeleton ||
          feed.refreshing ||
          feed.loadStatus === 'loading' ||
          feed.loadStatus === 'no-more'
        "
        @click="more"
      >
        {{ feed.loadStatus === 'loading' ? '加载中…' : '加载下一页' }}
      </button>
    </div>
    <div
      ref="scroller"
      class="paging-scroller"
      tabindex="0"
      aria-label="分页列表局部滚动区"
      @scroll="scroll"
      @pointerdown="down"
      @pointermove="move"
      @pointerup="up"
      @pointercancel="up"
    >
      <div v-if="distance || feed.refreshing" class="paging-hint" role="status">
        {{ feed.refreshing ? '正在刷新…' : distance >= 48 ? '松开刷新' : '下拉刷新' }}
      </div>
      <div
        v-if="feed.skeleton"
        class="paging-skeleton"
        role="status"
        aria-label="骨架屏加载中"
      >
        <i v-for="n in 5" :key="n" />
      </div>
      <div v-else-if="refreshOnly" class="dashboard">
        <strong>今日数据看板</strong>
        <div>
          <span>今日订单</span><b>{{ 24 + dashboardRevision }}</b>
        </div>
        <div>
          <span>今日收入</span><b>¥{{ 1280 + dashboardRevision * 80 }}</b>
        </div>
        <small>{{ updated || '下拉或点击模拟刷新更新数据' }}</small>
      </div>
      <div v-else-if="feed.empty" class="paging-empty">
        <span class="m-icon-glyph m-icon-inbox" /><strong>暂无数据</strong>
        <p>刷新后将重新请求列表</p>
      </div>
      <div v-else>
        <div v-for="item in feed.list" :key="item.id" class="paging-row">
          <strong>{{ item.title }}</strong><small>每次加载 6 条数据</small>
        </div>
        <button
          v-if="!refreshOnly"
          type="button"
          class="paging-more"
          :disabled="feed.loadStatus === 'loading' || feed.loadStatus === 'no-more'"
          @click="more"
        >
          {{
            feed.loadStatus === 'loading'
              ? '加载中…'
              : feed.loadStatus === 'no-more'
                ? '没有更多了'
                : '点击或上拉加载更多'
          }}
        </button>
        <p v-else class="paging-hint">已关闭上拉分页</p>
      </div>
    </div>
    <p v-if="!refreshOnly" class="paging-hint" role="status">
      共 {{ feed.totalCount }} 条
    </p>
  </div>
</template>
<style scoped>
.paging-preview {
  border-radius: 12px;
  overflow: hidden;
  background: var(--m-bg-container);
}
.paging-scroller {
  height: 260px;
  overflow-y: auto;
  overscroll-behavior: contain;
  touch-action: pan-y;
  scrollbar-width: none;
}
.paging-row {
  padding: 16px;
  border-bottom: 1px solid var(--m-border-color);
}
strong,
small {
  display: block;
}
small,
p {
  font-size: 11px;
  color: var(--m-text-secondary);
}
.paging-row small {
  margin-top: 4px;
}
.paging-more {
  width: 100%;
  padding: 16px;
  color: var(--m-primary-color);
}
.paging-more:disabled {
  color: var(--m-text-secondary);
}
.paging-hint {
  text-align: center;
  padding: 10px;
  font-size: 11px;
  color: var(--m-text-secondary);
}
.paging-skeleton {
  padding: 16px;
}
.paging-skeleton i {
  display: block;
  margin: 14px 0;
  height: 32px;
  border-radius: 6px;
  background: linear-gradient(
    100deg,
    var(--m-fill-color-2),
    var(--m-fill-color-3),
    var(--m-fill-color-2)
  );
  background-size: 200% 100%;
  animation: shine 1.2s infinite;
}
.paging-empty {
  height: 220px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  justify-content: center;
}
.paging-empty span {
  font-size: 40px;
  color: var(--m-primary-color);
}
@keyframes shine {
  to {
    background-position: -200% 0;
  }
}
</style>

<style scoped>
.paging-tools {
  display: flex;
  gap: 8px;
  padding: 12px;
  border-bottom: 1px solid var(--m-border-color);
}
.paging-tools button {
  flex: 1;
}
.dashboard {
  padding: 20px 16px;
}
.dashboard > strong {
  font-size: 14px;
  margin-bottom: 16px;
}
.dashboard > div {
  display: flex;
  justify-content: space-between;
  padding: 16px 0;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 13px;
}
.dashboard b {
  color: var(--m-primary-color);
}
.dashboard > small {
  margin-top: 16px;
}
</style>
