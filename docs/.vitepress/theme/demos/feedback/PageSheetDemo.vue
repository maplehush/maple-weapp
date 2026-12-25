<script setup lang="ts">
import { ref } from 'vue';
import { useDemoOverlay } from './use-demo-overlay';
const visible = ref(false);
function close() {
  visible.value = false;
}
const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(visible, close);
</script>
<template>
  <h3 class="m-demo-section-title">层叠详情抽屉</h3>
  <button type="button" class="mp-cell is-clickable" @click="visible = true">
    <span>打开层叠页抽屉</span><span>›</span></button
  ><Teleport v-if="screen" :to="screen"
    ><Transition name="m-fade"
      ><div v-if="visible" class="m-h5-mask" @click="close" /></Transition
    ><Transition name="m-slide-up" @after-leave="afterLeave"
      ><section
        v-if="visible"
        ref="panel"
        class="m-h5-sheet"
        style="height: 85%"
        role="dialog"
        aria-modal="true"
        aria-label="服务协议与说明"
        tabindex="-1"
        @keydown="onKeydown"
      >
        <div class="m-h5-sheet__bar" />
        <header class="m-h5-sheet__head">
          <strong class="m-h5-sheet__title">服务协议与说明</strong
          ><button type="button" class="m-h5-close" aria-label="关闭抽屉" @click="close">
            ×
          </button>
        </header>
        <div class="m-h5-sheet__body">
          <section v-for="n in 16" :key="n" class="sheet-paragraph">
            <strong>服务说明 {{ n }}</strong>
            <p>层叠抽屉内的可滚动正文内容。此处用于演示详情阅读与独立滚动。</p>
          </section>
        </div>
      </section></Transition
    ></Teleport
  >
</template>
<style scoped>
.sheet-paragraph {
  padding: 16px 0;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 13px;
}
.sheet-paragraph p {
  margin-top: 10px;
  line-height: 1.7;
  color: var(--m-text-secondary);
  font-size: 12px;
}
</style>
