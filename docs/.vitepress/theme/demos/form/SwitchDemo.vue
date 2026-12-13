<script setup lang="ts">
import { inject, onUnmounted, ref } from 'vue';
import { demoToastKey } from '../context';

const toast = inject(demoToastKey);
const s1 = ref(true);
const s2 = ref(false);
const asyncVal = ref(false);
const asyncLoading = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

const toggleAsync = () => {
  if (asyncLoading.value) return;
  asyncLoading.value = true;
  timer = setTimeout(() => {
    asyncVal.value = !asyncVal.value;
    asyncLoading.value = false;
    toast?.(asyncVal.value ? '已异步开启' : '已异步关闭', 'success');
  }, 900);
};
onUnmounted(() => clearTimeout(timer));
</script>

<template>
  <h3 class="mp-sec">基础与禁用</h3>
  <div class="mp-cell-group">
    <div class="mp-cell">
      <span>默认开启</span>
      <button
        type="button"
        class="mp-switch"
        :class="{ 'is-checked': s1 }"
        role="switch"
        aria-label="默认开启"
        :aria-checked="s1"
        @click="s1 = !s1"
      >
        <span class="mp-switch__thumb" />
      </button>
    </div>
    <div class="mp-cell">
      <span>默认关闭</span>
      <button
        type="button"
        class="mp-switch"
        :class="{ 'is-checked': s2 }"
        role="switch"
        aria-label="默认关闭"
        :aria-checked="s2"
        @click="s2 = !s2"
      >
        <span class="mp-switch__thumb" />
      </button>
    </div>
    <div class="mp-cell">
      <span>禁用状态</span>
      <button
        type="button"
        class="mp-switch is-checked is-disabled"
        role="switch"
        aria-label="禁用状态"
        aria-checked="true"
        disabled
      >
        <span class="mp-switch__thumb" />
      </button>
    </div>
  </div>

  <h3 class="mp-sec">异步控制 (loading)</h3>
  <div class="mp-cell-group">
    <div class="mp-cell">
      <span>点击模拟异步请求</span>
      <button
        type="button"
        class="mp-switch"
        :class="{ 'is-checked': asyncVal }"
        role="switch"
        aria-label="异步开关"
        :aria-checked="asyncVal"
        :aria-busy="asyncLoading"
        :disabled="asyncLoading"
        @click="toggleAsync"
      >
        <span class="mp-switch__thumb">
          <span
            v-if="asyncLoading"
            class="m-icon-glyph m-icon-loader-circle mp-spin"
            aria-hidden="true"
            style="font-size: 11px; color: var(--m-primary-color)"
          />
        </span>
      </button>
    </div>
  </div>
</template>
