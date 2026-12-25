<script setup lang="ts">
import { inject, ref } from 'vue';
import { DIGITS, keyboardInput } from '../../../../../src/common/utils/keyboard';
import { demoScreenKey } from '../context';
const screen = inject(demoScreenKey),
  visible = ref(false),
  value = ref('');
function input(key: string) {
  value.value = keyboardInput(value.value, key, 'number', 'province', -1) ?? value.value;
}
function remove() {
  value.value = value.value.slice(0, -1);
}
</script>
<template>
  <h3 class="m-demo-section-title">数字键盘</h3>
  <button type="button" class="mp-cell is-clickable" @click="visible = true">
    <span>弹出数字键盘</span><span>{{ value || '点击输入' }}　›</span></button
  ><Teleport v-if="screen" :to="screen"
    ><div v-if="visible" class="keyboard-layer" @keydown.esc.stop="visible = false">
      <button
        type="button"
        class="keyboard-overlay"
        aria-label="关闭键盘遮罩"
        @click="visible = false"
        @wheel.prevent
        @touchmove.prevent
      />
      <section
        class="m-keyboard"
        role="dialog"
        aria-modal="true"
        aria-label="数字安全键盘"
      >
        <header>
          <span
            ><i
              class="m-icon-glyph m-icon-shield-check"
              aria-hidden="true"
            />安全键盘</span
          ><button type="button" @click="visible = false">确认</button>
        </header>
        <div class="m-keyboard__standard">
          <button
            v-for="key in DIGITS.slice(0, 9)"
            :key="key"
            type="button"
            class="keyboard-key"
            @click="input(key)"
          >
            {{ key }}</button
          ><span class="keyboard-empty" /><button
            type="button"
            class="keyboard-key"
            @click="input('0')"
          >
            0</button
          ><button type="button" class="keyboard-key" aria-label="退格" @click="remove">
            <i class="m-icon-glyph m-icon-delete" aria-hidden="true" />
          </button>
        </div>
      </section></div
  ></Teleport>
</template>
<style scoped>
.keyboard-layer {
  position: absolute;
  inset: 0;
  z-index: 70;
}
.keyboard-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: var(--m-bg-overlay);
}
.m-keyboard {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding-bottom: 20px;
  background: var(--m-fill-color-1);
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 16px;
  background: var(--m-bg-container);
  font-size: 13px;
}
header span {
  display: flex;
  align-items: center;
  gap: 6px;
}
header button,
header i {
  color: var(--m-primary-color);
}
.m-keyboard__standard {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
  padding: 7px;
}
.keyboard-key {
  display: grid;
  place-items: center;
  height: 44px;
  border-radius: 7px;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  font-size: 23px;
  box-shadow: 0 1px 1px #0001;
}
.keyboard-key:active {
  background: var(--m-fill-color-2);
}
.keyboard-key .m-icon-glyph {
  font-size: 23px;
}
</style>
