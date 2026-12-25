<script setup lang="ts">
import { computed, ref } from 'vue';
import { useDemoOverlay } from './use-demo-overlay';
const visible = ref(false),
  mode = ref('base'),
  message = ref('');
function open(next: string) {
  mode.value = next;
  visible.value = true;
}
function close() {
  visible.value = false;
  message.value = '已取消';
}
function confirm() {
  visible.value = false;
  message.value = mode.value === 'danger' ? '已确认删除（演示）' : '已确认';
}
const title = computed(() =>
  mode.value === 'danger' ? '确认删除' : mode.value === 'alert' ? '信息提示' : '确认操作',
);
const content = computed(() =>
  mode.value === 'danger'
    ? '删除后该记录将无法恢复，请谨慎操作。'
    : mode.value === 'alert'
      ? '内容已更新完成。'
      : '是否应用当前配置？',
);
const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible, close);
</script>
<template>
  <h3 class="m-demo-section-title">基础与警示确认框</h3>
  <div class="mp-cell-group">
    <button
      v-for="item in [
        { value: 'base', label: '基础确认框' },
        { value: 'alert', label: '单按钮提示框' },
        { value: 'danger', label: '危险警示确认框' },
      ]"
      :key="item.value"
      type="button"
      class="mp-cell is-clickable"
      @click="open(item.value)"
    >
      <span>{{ item.label }}</span
      ><span>›</span>
    </button>
  </div>
  <p class="feedback-result" role="status">{{ message }}</p>
  <Teleport v-if="screen" :to="screen"
    ><Transition name="m-fade"
      ><div v-if="visible" class="m-h5-mask" @click="close" /></Transition
    ><Transition name="m-zoom" @after-leave="afterLeave"
      ><div v-if="visible" class="m-h5-dialog-wrap">
        <div
          ref="panel"
          class="m-h5-dialog"
          role="dialog"
          aria-modal="true"
          aria-label="确认框"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <div class="m-h5-dialog__title">{{ title }}</div>
          <div class="m-h5-dialog__desc">{{ content }}</div>
          <div class="m-h5-dialog__actions">
            <button
              v-if="mode !== 'alert'"
              type="button"
              class="m-h5-dialog__btn m-h5-dialog__btn--cancel"
              @click="close"
            >
              取消</button
            ><button
              type="button"
              class="m-h5-dialog__btn"
              :class="
                mode === 'danger'
                  ? 'm-h5-dialog__btn--danger'
                  : 'm-h5-dialog__btn--primary'
              "
              @click="confirm"
            >
              {{ mode === 'danger' ? '确认删除' : '确认' }}
            </button>
          </div>
        </div>
      </div></Transition
    ></Teleport
  >
</template>
<style scoped>
.feedback-result {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 16px;
}
</style>
