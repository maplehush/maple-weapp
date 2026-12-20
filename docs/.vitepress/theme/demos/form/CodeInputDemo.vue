<script setup lang="ts">
import { inject, ref } from "vue";
import CodeInputField from "./CodeInputField.vue";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey),
  value = ref(""),
  length = ref(6),
  size = ref("medium"),
  customSize = ref(false),
  formatter = ref("upper"),
  variant = ref("outlined"),
  separator = ref(false),
  mask = ref("none"),
  disabled = ref(false),
  error = ref(false),
  message = ref(""),
  custom = ref(""),
  keyboard = ref(false),
  customField = ref<InstanceType<typeof CodeInputField>>();
function complete() {
  message.value = "输入完成";
}
function key(value: string) {
  if (custom.value.length < 6) custom.value += value;
}
function close() {
  keyboard.value = false;
  customField.value?.blur();
}
</script>
<template>
  <h3 class="mp-sec">整段输入 / 粘贴与格式化</h3>
  <div class="code-options">
    <label
      >尺寸<select v-model="size" aria-label="尺寸">
        <option>small</option>
        <option>medium</option>
        <option>large</option>
      </select></label
    ><label><input v-model="customSize" type="checkbox" />自定义格子尺寸</label>
    <label
      >位数<select
        v-model.number="length"
        aria-label="位数"
        @change="value = ''"
      >
        <option :value="4">4</option>
        <option :value="6">6</option>
        <option :value="8">8</option>
      </select></label
    ><label
      >变体<select v-model="variant" aria-label="变体">
        <option>outlined</option>
        <option>filled</option>
        <option>underline</option>
      </select></label
    ><label
      >格式<select v-model="formatter" aria-label="格式" @change="value = ''">
        <option>none</option>
        <option>upper</option>
        <option>lower</option>
        <option>number</option>
        <option>alphanumeric</option>
      </select></label
    ><label
      >掩码<select v-model="mask" aria-label="掩码">
        <option value="none">无</option>
        <option value="dot">圆点</option>
        <option value="star">*</option>
      </select></label
    ><label><input v-model="separator" type="checkbox" />分隔符</label
    ><label><input v-model="disabled" type="checkbox" />禁用</label
    ><label><input v-model="error" type="checkbox" />错误态</label>
  </div>
  <CodeInputField
    v-model="value"
    :size="size"
    :item-width="customSize ? '72rpx' : ''"
    :item-height="customSize ? '80rpx' : ''"
    :font-size="customSize ? '30rpx' : ''"
    :radius="customSize ? '8rpx' : ''"
    :length="length"
    :formatter="formatter"
    :variant="variant"
    :mask="mask === 'dot' ? true : mask === 'star' ? '*' : false"
    :separator="separator ? '-' : ''"
    :disabled="disabled"
    :status="error ? 'error' : 'default'"
    label="原生验证码"
    @complete="complete"
  />
  <p class="code-result">{{ message }}</p>
  <h3 class="mp-sec">8 位紧凑适配与禁用态</h3>
  <CodeInputField
    model-value="12345678"
    :length="8"
    separator="-"
    variant="underline"
    :disabled="true"
    label="八位禁用示例"
  />
  <h3 class="mp-sec">联动虚拟键盘</h3>
  <CodeInputField
    ref="customField"
    v-model="custom"
    formatter="number"
    :system="false"
    label="虚拟键盘验证码"
    @focus="keyboard = true"
    @complete="complete"
  />
  <p class="code-hint">点击格子打开组件键盘，不创建原生 input。</p>
  <Teleport v-if="screen" :to="screen"
    ><div v-if="keyboard" class="code-keyboard-layer">
      <section class="code-keyboard" role="dialog" aria-label="验证码键盘">
        <header>
          <span>输入验证码</span
          ><button type="button" @click="close">完成</button>
        </header>
        <div class="code-keyboard-grid">
          <button
            v-for="digit in ['1', '2', '3', '4', '5', '6', '7', '8', '9']"
            :key="digit"
            type="button"
            @click="key(digit)"
          >
            {{ digit }}</button><button
            type="button"
            @click="custom = custom.slice(0, -1)"
            aria-label="退格"
          >
            <i class="m-icon-glyph m-icon-delete" aria-hidden="true" /></button
          ><button type="button" @click="key('0')">0</button
          ><button type="button" @click="close">确认</button>
        </div>
      </section>
    </div></Teleport
  >
</template>
<style scoped>
.code-options {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
  margin: 12px 0 20px;
}
.code-result,
.code-hint {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin: 12px 0;
}
.code-keyboard-layer {
  position: absolute;
  inset: 0;
  z-index: 70;
  pointer-events: none;
}
.code-keyboard {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  background: var(--m-bg-elevated);
  padding: 12px 12px 24px;
}
.code-keyboard header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 0 16px;
  font-size: 13px;
}
.code-keyboard header button {
  color: var(--m-primary-color);
}
.code-keyboard-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 6px;
}
.code-keyboard-grid button {
  height: 46px;
  border-radius: 7px;
  background: var(--m-bg-container);
  box-shadow: 0 1px 0 #0002;
  font-size: 20px;
}
.code-keyboard-grid button:active {
  background: var(--m-fill-color-2);
}
</style>
