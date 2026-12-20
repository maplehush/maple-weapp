<script setup lang="ts">
import { useDemoOverlay } from "./use-demo-overlay";
import { ref } from "vue";

type SheetMode = "basic" | "footer" | "tall";

const visible = ref(false);
const mode = ref<SheetMode>("basic");
const lastLog = ref("点击下方按钮体验半屏页");

function open(next: SheetMode) {
  mode.value = next;
  visible.value = true;
}

function close(reason = "关闭半屏页") {
  if (!visible.value) return;
  visible.value = false;
  lastLog.value = reason;
}

const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible, () =>
  close("按 Esc 关闭半屏页"),
);
</script>

<template>
  <div class="m-demo-page">
    <div class="m-demo-status">{{ lastLog }}</div>

    <div class="m-demo-section">
      <div class="m-demo-title">基础用法</div>
      <button type="button" class="m-demo-cell" @click="open('basic')">
        <span>基础半屏页（标题 + 副标题）</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('footer')">
        <span>带吸底主按钮与滚动内容</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('tall')">
        <span>自定义高屏占比（72%）</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
    </div>

    <Teleport v-if="screen" :to="screen">
      <Transition name="m-fade">
        <div v-if="visible" class="m-h5-mask" @click="close('点击遮罩关闭')" />
      </Transition>

      <Transition name="m-slide-up" @after-leave="afterLeave">
        <div
          v-if="visible"
          class="m-h5-sheet"
          ref="panel"
          role="dialog"
          aria-label="半屏页"
          tabindex="-1"
          @keydown="onKeydown"
          :style="{
            height: mode === 'tall' ? '72%' : mode === 'footer' ? '58%' : '46%',
          }"
        >
          <div class="m-h5-sheet__bar" />
          <div class="m-h5-sheet__head">
            <div>
              <div class="m-h5-sheet__title">
                {{
                  mode === "tall"
                    ? "详情配置"
                    : mode === "footer"
                      ? "确认服务说明"
                      : "半屏页标题"
                }}
              </div>
              <div class="m-h5-sheet__sub">
                支持顶部圆角、内容区独立滚动与底部操作区
              </div>
            </div>
            <button
              type="button"
              class="m-h5-close"
              aria-label="关闭"
              @click="close('点击右上关闭')"
            >
              ×
            </button>
          </div>

          <div class="m-h5-sheet__body">
            <div
              v-for="n in mode === 'basic' ? 3 : 8"
              :key="n"
              class="m-h5-sheet__row"
            >
              <span>配置条目 {{ n }}</span>
              <span class="m-h5-muted">已启用</span>
            </div>
          </div>

          <div v-if="mode === 'footer'" class="m-h5-sheet__foot">
            <button
              type="button"
              class="m-h5-btn m-h5-btn--primary"
              @click="close('已确认并关闭半屏页')"
            >
              确认保存
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
