<script setup lang="ts">
import { ref, useId } from 'vue';

const nickname = ref('Maple');
const password = ref('123456');
const showPassword = ref(false);
const nicknameField = ref<HTMLInputElement>();
const id = useId();

function clearNickname() {
  nickname.value = '';
  nicknameField.value?.focus();
}
</script>

<template>
  <h3 class="mp-sec">基础输入与清空</h3>
  <div class="mp-cell-group">
    <div class="mp-cell">
      <label :for="`${id}-nickname`">昵称</label>
      <input :id="`${id}-nickname`" ref="nicknameField" v-model="nickname" class="mp-field" placeholder="请输入昵称" />
      <button v-if="nickname" type="button" class="mp-icon-action" aria-label="清空昵称" @click="clearNickname">
        <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
      </button>
    </div>
    <div class="mp-cell">
      <label :for="`${id}-password`">密码</label>
      <input
        :id="`${id}-password`"
        v-model="password"
        class="mp-field"
        :type="showPassword ? 'text' : 'password'"
        placeholder="请输入密码"
        autocomplete="off"
      />
      <button
        type="button"
        class="mp-icon-action"
        :aria-label="showPassword ? '隐藏密码' : '显示密码'"
        @click="showPassword = !showPassword"
      >
        <span class="m-icon-glyph" :class="showPassword ? 'm-icon-eye-off' : 'm-icon-eye'" aria-hidden="true" />
      </button>
    </div>
  </div>
</template>
