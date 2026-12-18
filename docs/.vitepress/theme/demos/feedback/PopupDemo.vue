<script setup lang="ts">
import { nextTick, ref } from 'vue';
const overlayBlur = ref(true);
const placement = ref<'bottom' | 'center' | 'top'>('bottom');
const visible = ref(false);
const panel = ref<HTMLElement>();
const trigger = ref<HTMLButtonElement>();
async function open() {
  visible.value = true;
  await nextTick();
  panel.value?.focus();
}
function close() {
  visible.value = false;
  trigger.value?.focus();
}
</script>
<template>
  <h3 class="mp-sec">毛玻璃遮罩</h3>
  <label class="mp-cell"
    ><span>overlay-blur</span
    ><input v-model="overlayBlur" type="checkbox" aria-label="开启毛玻璃遮罩"
  /></label>
  <h3 class="mp-sec">弹出位置</h3>
  <div class="mp-wrap-row">
    <button
      v-for="p in ['bottom', 'center', 'top'] as const"
      :key="p"
      type="button"
      class="mp-btn"
      :class="placement === p ? 'mp-btn--primary' : 'mp-btn--default'"
      :aria-pressed="placement === p"
      @click="placement = p"
    >
      {{ p }}
    </button>
  </div>
  <div class="mp-card" style="margin-top: 12px">
    <p>底层卡片与文字帮助观察模糊效果。</p>
    <button
      ref="trigger"
      type="button"
      class="mp-btn mp-btn--primary mp-btn--block"
      @click="open"
    >
      打开弹出层
    </button>
  </div>
  <div
    v-if="visible"
    class="mp-overlay-mask"
    :class="[{ 'is-blur': overlayBlur }, `mp-overlay-mask--${placement}`]"
    @click.self="close"
    @keydown.esc.stop.prevent="close"
  >
    <section
      ref="panel"
      tabindex="-1"
      role="dialog"
      aria-label="弹出层预览"
      class="mp-popup-panel"
    >
      <h3>毛玻璃弹出层</h3>
      <p>{{ overlayBlur ? '模糊遮罩已开启' : '普通遮罩' }}</p>
      <label class="mp-cell"
        ><span>实时切换模糊</span
        ><input v-model="overlayBlur" type="checkbox" aria-label="切换遮罩模糊"
      /></label>
      <button
        type="button"
        class="mp-btn mp-btn--primary mp-btn--block"
        @click="close"
      >
        关闭弹出层
      </button>
    </section>
  </div>
</template>
