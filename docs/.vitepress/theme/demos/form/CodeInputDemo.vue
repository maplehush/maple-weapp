<script setup lang="ts">
import { inject, ref } from 'vue';
import CodeInputField from './CodeInputField.vue';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey),
  code = ref(''),
  pin = ref('');
</script>
<template>
  <h3 class="m-demo-section-title">6 位短信验证码</h3>
  <div class="mp-card">
    <CodeInputField
      v-model="code"
      :length="6"
      formatter="number"
      label="6 位短信验证码"
      @complete="toast?.('验证码输入完成', 'success')"
    />
  </div>
  <h3 class="m-demo-section-title">密文密码模式</h3>
  <div class="mp-card">
    <CodeInputField
      v-model="pin"
      :length="4"
      formatter="number"
      :mask="true"
      label="4 位密文密码"
    />
  </div>
</template>
