<script setup lang="ts">
import { useDemoOverlay } from "./use-demo-overlay";
import { onBeforeUnmount, ref } from "vue";

type DialogMode = "confirm" | "alert" | "danger" | "async";

const visible = ref(false);
const mode = ref<DialogMode>("confirm");
const loading = ref(false);
const lastLog = ref("点击下方按钮体验对话框");
let timer: ReturnType<typeof setTimeout> | undefined;
let revision = 0;
function clearPending() {
  revision++;
  clearTimeout(timer);
  timer = undefined;
}
onBeforeUnmount(clearPending);

function open(next: DialogMode) {
  clearPending();
  mode.value = next;
  loading.value = false;
  visible.value = true;
}

function onCancel() {
  if (!visible.value || loading.value) return;
  visible.value = false;
  lastLog.value = "用户点击了取消";
}

function onConfirm() {
  if (!visible.value) return;
  if (mode.value === "async") {
    if (loading.value) return;
    loading.value = true;
    const pending = ++revision;
    timer = setTimeout(() => {
      if (pending !== revision || !visible.value) return;
      timer = undefined;
      loading.value = false;
      visible.value = false;
      lastLog.value = "异步提交完成，对话框已关闭";
    }, 900);
    return;
  }
  visible.value = false;
  lastLog.value = mode.value === "danger" ? "已执行删除操作" : "用户点击了确认";
}

const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(
  visible,
  onCancel,
);
</script>

<template>
  <div class="m-demo-page">
    <div class="m-demo-status">{{ lastLog }}</div>

    <div class="m-demo-section">
      <div class="m-demo-title">对话框类型</div>
      <button type="button" class="m-demo-cell" @click="open('confirm')">
        <span>标准确认对话框</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('alert')">
        <span>单按钮提示框</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('danger')">
        <span>警示删除确认</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('async')">
        <span>异步关闭（Loading 态）</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
    </div>

    <Teleport v-if="screen" :to="screen">
      <Transition name="m-fade">
        <div v-if="visible" class="m-h5-mask" @click="onCancel" />
      </Transition>

      <Transition name="m-zoom" @after-leave="afterLeave">
        <div v-if="visible" class="m-h5-dialog-wrap">
          <div
            class="m-h5-dialog"
            :aria-busy="loading"
            ref="panel"
            role="dialog"
            aria-label="对话框"
            tabindex="-1"
            @keydown="onKeydown"
          >
            <div class="m-h5-dialog__title">
              {{
                mode === "danger"
                  ? "确认删除记录？"
                  : mode === "alert"
                    ? "版本更新提示"
                    : mode === "async"
                      ? "提交审核"
                      : "确认操作"
              }}
            </div>
            <div class="m-h5-dialog__desc">
              {{
                mode === "danger"
                  ? "删除后数据将无法恢复，请确认是否继续执行该操作。"
                  : mode === "alert"
                    ? "当前已同步至最新组件配置，所有主题变量即时生效。"
                    : mode === "async"
                      ? "点击确认后将模拟异步请求 900ms，完成后自动关闭弹窗。"
                      : "是否将当前配置应用到全部组件页面？"
              }}
            </div>

            <div class="m-h5-dialog__actions">
              <button
                v-if="mode !== 'alert'"
                class="m-h5-dialog__btn m-h5-dialog__btn--cancel"
                :disabled="loading"
                @click="onCancel"
              >
                取消
              </button>
              <button
                class="m-h5-dialog__btn"
                :disabled="loading"
                :class="
                  mode === 'danger'
                    ? 'm-h5-dialog__btn--danger'
                    : 'm-h5-dialog__btn--primary'
                "
                @click="onConfirm"
              >
                {{
                  loading ? "提交中..." : mode === "danger" ? "删除" : "确认"
                }}
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
