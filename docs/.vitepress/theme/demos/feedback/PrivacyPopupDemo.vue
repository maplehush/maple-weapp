<script setup lang="ts">
import { useDemoOverlay } from "./use-demo-overlay";
import { ref } from "vue";

const visible = ref(false);
const customMode = ref(false);
const authState = ref<"pending" | "agreed" | "rejected">("pending");
const contractHint = ref("");

function open(isCustom: boolean) {
  customMode.value = isCustom;
  contractHint.value = "";
  visible.value = true;
}

function onOpenContract() {
  if (!visible.value) return;
  contractHint.value = "已模拟调用 wx.openPrivacyContract() 打开隐私协议页";
}

function onReject() {
  if (!visible.value) return;
  visible.value = false;
  authState.value = "rejected";
}

function onAgree() {
  if (!visible.value) return;
  visible.value = false;
  authState.value = "agreed";
}

const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible);
</script>

<template>
  <div class="m-demo-page">
    <div class="m-demo-status">
      当前授权态：
      <strong>
        {{
          authState === "agreed"
            ? "已同意授权"
            : authState === "rejected"
              ? "已拒绝"
              : "未触发"
        }}
      </strong>
    </div>

    <div class="m-demo-section">
      <div class="m-demo-title">微信隐私保护拦截模拟</div>
      <button type="button" class="m-demo-cell" @click="open(false)">
        <span>模拟触发隐私授权弹窗</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open(true)">
        <span>自定义应用名与说明文案</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
    </div>

    <Teleport v-if="screen" :to="screen">
      <Transition name="m-fade">
        <div v-if="visible" class="m-h5-mask" />
      </Transition>

      <Transition name="m-slide-up" @after-leave="afterLeave">
        <div
          v-if="visible"
          class="m-h5-privacy"
          ref="panel"
          role="dialog"
          aria-label="隐私授权演示"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <div class="m-h5-privacy__badge">✓</div>
          <div class="m-h5-privacy__title">
            {{ customMode ? "Maple Weapp 隐私保护指引" : "用户隐私保护提示" }}
          </div>
          <p class="m-h5-privacy__desc">
            在你使用{{
              customMode ? "复制内容、保存图片" : "相关服务"
            }}之前，请仔细阅读
            <button
              type="button"
              class="m-h5-privacy__link"
              @click="onOpenContract"
            >
              《小程序隐私保护指引》
            </button>
            。如你同意该指引，请点击“同意并继续”开始使用。
          </p>

          <div v-if="contractHint" class="m-h5-privacy__hint">
            {{ contractHint }}
          </div>

          <div class="m-h5-privacy__actions">
            <button
              type="button"
              class="m-h5-btn m-h5-btn--ghost"
              @click="onReject"
            >
              拒绝
            </button>
            <button
              type="button"
              class="m-h5-btn m-h5-btn--primary"
              @click="onAgree"
            >
              同意并继续
            </button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
