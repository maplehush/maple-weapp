<script setup lang="ts">
import { ref } from 'vue';
const content = ref('轻量、现代、可深度定制的微信小程序组件库。');
</script>

<template>
  <h3 class="mp-sec">字数实时统计</h3>
  <div class="mp-card">
    <textarea
      v-model="content"
      maxlength="140"
      aria-label="演示内容"
      rows="4"
      placeholder="请输入内容..."
      style="width: 100%; border: none; resize: none; background: transparent; font-size: 13px; line-height: 1.6"
    />
    <div style="text-align: right; font-size: 11px; color: var(--m-text-color-secondary)">
      {{ content.length }} / 140
    </div>
  </div>
</template>
