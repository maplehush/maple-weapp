<script setup lang="ts">
import { ref } from 'vue';
import { useDemoOverlay } from './use-demo-overlay';
const visible = ref(false),
  placement = ref('bottom');
function close() {
  visible.value = false;
}
function open(position: string) {
  placement.value = position;
  visible.value = true;
}
const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible, close);
const positions = [
  { value: 'bottom', label: '底部弹出' },
  { value: 'center', label: '居中弹出' },
  { value: 'top', label: '顶部弹出' },
  { value: 'right', label: '右侧弹出' },
];
</script>
<template>
  <h3 class="m-demo-section-title">弹出位置</h3>
  <div class="mp-cell-group">
    <button
      v-for="item in positions"
      :key="item.value"
      type="button"
      class="mp-cell is-clickable"
      @click="open(item.value)"
    >
      <span>{{ item.label }}</span
      ><span>›</span>
    </button>
  </div>
  <Teleport v-if="screen" :to="screen"
    ><Transition name="popup" @after-leave="afterLeave"
      ><div v-if="visible" class="popup-mask" :class="placement" @click.self="close">
        <section
          ref="panel"
          class="popup-panel"
          role="dialog"
          aria-modal="true"
          aria-label="弹层内容区域"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <i v-if="placement === 'bottom'" class="handle" aria-hidden="true" />
          <div class="popup-body">
            <strong>弹层内容区域</strong
            ><button type="button" class="mp-btn mp-btn--primary" @click="close">
              关闭弹层
            </button>
          </div>
        </section>
      </div></Transition
    ></Teleport
  >
</template>
<style scoped>
.popup-mask {
  position: absolute;
  inset: 0;
  z-index: 50;
  display: flex;
  background: var(--m-bg-overlay);
}
.popup-mask.bottom {
  align-items: flex-end;
}
.popup-mask.top {
  align-items: flex-start;
}
.popup-mask.center {
  align-items: center;
  justify-content: center;
}
.popup-mask.right {
  justify-content: flex-end;
}
.popup-panel {
  width: 100%;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  border-radius: 16px 16px 0 0;
  outline: none;
}
.top .popup-panel {
  border-radius: 0 0 16px 16px;
}
.center .popup-panel {
  width: calc(100% - 40px);
  border-radius: 16px;
}
.right .popup-panel {
  width: 75%;
  height: 100%;
  border-radius: 16px 0 0 16px;
}
.popup-body {
  display: flex;
  min-height: 200px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 28px;
  padding: 24px;
  box-sizing: border-box;
}
.right .popup-body {
  height: 100%;
}
.popup-body strong {
  font-size: 15px;
}
.handle {
  display: block;
  width: 36px;
  height: 4px;
  margin: 10px auto 0;
  border-radius: 99px;
  background: var(--m-border-color);
}
.popup-enter-active,
.popup-leave-active {
  transition: opacity 280ms;
}
.popup-enter-active .popup-panel,
.popup-leave-active .popup-panel {
  transition: transform 280ms var(--m-motion-ease-out);
}
.popup-enter-from,
.popup-leave-to {
  opacity: 0;
}
.popup-enter-from.bottom .popup-panel,
.popup-leave-to.bottom .popup-panel {
  transform: translateY(100%);
}
.popup-enter-from.top .popup-panel,
.popup-leave-to.top .popup-panel {
  transform: translateY(-100%);
}
.popup-enter-from.right .popup-panel,
.popup-leave-to.right .popup-panel {
  transform: translateX(100%);
}
.popup-enter-from.center .popup-panel,
.popup-leave-to.center .popup-panel {
  transform: scale(0.9);
}
</style>
