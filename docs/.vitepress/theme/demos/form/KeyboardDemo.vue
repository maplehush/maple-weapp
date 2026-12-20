<script setup lang="ts">
import { inject, ref, watch } from "vue";
import {
  DIGITS,
  PROVINCES,
  PLATE_ALNUM,
  shuffleDigits,
  keyboardInput,
} from "../../../../../src/common/utils/keyboard";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey),
  visible = ref(false),
  value = ref(""),
  type = ref("number"),
  layout = ref("compact"),
  overlay = ref(false),
  max = ref(18),
  badge = ref(true),
  digits = ref(DIGITS.slice()),
  plateMode = ref("province"),
  message = ref("");
function configure() {
  digits.value = type.value === "random" ? shuffleDigits() : DIGITS.slice();
  plateMode.value = value.value ? "alnum" : "province";
}
watch(type, () => {
  value.value = "";
  plateMode.value = "province";
  if (visible.value) configure();
});
function open() {
  configure();
  visible.value = true;
  message.value = "";
}
function input(key: string) {
  const next = keyboardInput(
    value.value,
    key,
    type.value,
    plateMode.value,
    max.value,
  );
  if (next === null) return;
  value.value = next;
  if (type.value === "plate" && plateMode.value === "province")
    plateMode.value = "alnum";
}
function remove() {
  value.value = Array.from(value.value).slice(0, -1).join("");
  if (type.value === "plate" && !value.value) plateMode.value = "province";
}
function confirm() {
  message.value = "确认：" + value.value;
  visible.value = false;
}
function close() {
  visible.value = false;
}
</script>
<template>
  <h3 class="mp-sec">五种模式与两套布局</h3>
  <label class="mp-cell"
    ><span>模式</span
    ><select v-model="type" aria-label="键盘模式">
      <option
        v-for="name in ['number', 'digit', 'idcard', 'plate', 'random']"
        :key="name"
      >
        {{ name }}
      </option>
    </select></label
  ><label class="mp-cell"
    ><span>布局</span
    ><select v-model="layout" aria-label="键盘布局">
      <option>compact</option>
      <option>standard</option>
    </select></label
  ><label class="mp-cell"
    ><span>显示遮罩</span><input v-model="overlay" type="checkbox" /></label
  ><label class="mp-cell"
    ><span>视觉护盾</span><input v-model="badge" type="checkbox" /></label
  ><label class="mp-cell"
    ><span>最大长度</span
    ><input v-model.number="max" aria-label="最大长度" type="number" min="-1"
  /></label>
  <button
    type="button"
    class="keyboard-output"
    role="textbox"
    aria-label="输入回显"
    aria-readonly="true"
    @click="open"
  >
    {{ value || "点击输入，背景仍可滚动" }}</button><button
    type="button"
    class="mp-btn mp-btn--primary"
    @click="open"
  >
    打开键盘
  </button>
  <p class="keyboard-result">{{ message }}</p>
  <div class="keyboard-scroll-note">向下滚动体验无遮罩交互</div>
  <Teleport v-if="screen" :to="screen"
    ><div v-if="visible" class="keyboard-layer">
      <button
        v-if="overlay"
        type="button"
        class="keyboard-overlay"
        aria-label="关闭键盘遮罩"
        @click="close"
      />
      <section
        class="m-keyboard"
        role="dialog"
        aria-label="虚拟键盘"
        :aria-modal="overlay"
        @keydown.esc="close"
      >
        <header class="m-keyboard__header">
          <div class="m-keyboard__safe">
            <i
              v-if="badge"
              class="m-icon-glyph m-icon-shield-check"
              aria-hidden="true"
            /><span>虚拟键盘</span>
          </div>
          <button
            v-if="layout === 'standard' || type === 'plate'"
            type="button"
            class="m-keyboard__done"
            @click="confirm"
          >
            确认</button
          ><button v-else type="button" aria-label="收起键盘" @click="close">
            <i class="m-icon-glyph m-icon-chevron-down" aria-hidden="true" />
          </button>
        </header>
        <div v-if="type === 'plate'" class="m-keyboard__plate">
          <div class="m-keyboard__plate-grid">
            <button
              v-for="key in plateMode === 'province' ? PROVINCES : PLATE_ALNUM"
              :key="key"
              type="button"
              class="m-keyboard__key m-keyboard__key--plate"
              @click="input(key)"
            >
              {{ key }}
            </button>
          </div>
          <div class="m-keyboard__plate-actions">
            <button
              type="button"
              class="m-keyboard__key m-keyboard__key--func"
              @click="
                plateMode = plateMode === 'province' ? 'alnum' : 'province'
              "
            >
              {{ plateMode === "province" ? "ABC" : "省市" }}</button><button
              type="button"
              class="m-keyboard__key m-keyboard__key--func"
              aria-label="退格"
              @click="remove"
            >
              <i class="m-icon-glyph m-icon-delete" aria-hidden="true" />
            </button>
          </div>
        </div>
        <div v-else-if="layout === 'compact'" class="m-keyboard__compact">
          <div class="m-keyboard__compact-left">
            <button
              v-for="key in digits.slice(0, 9)"
              :key="key"
              type="button"
              class="m-keyboard__key"
              @click="input(key)"
            >
              {{ key }}</button><button
              type="button"
              class="m-keyboard__key"
              :class="
                type === 'digit' || type === 'idcard'
                  ? 'm-keyboard__key--span2'
                  : 'm-keyboard__key--span3'
              "
              @click="input(digits[9])"
            >
              {{ digits[9] }}</button
            ><button
              v-if="type === 'digit' || type === 'idcard'"
              type="button"
              class="m-keyboard__key"
              @click="input(type === 'digit' ? '.' : 'X')"
            >
              {{ type === "digit" ? "." : "X" }}
            </button>
          </div>
          <div class="m-keyboard__compact-right">
            <button
              type="button"
              class="m-keyboard__key m-keyboard__key--delete"
              aria-label="退格"
              @click="remove"
            >
              <i
                class="m-icon-glyph m-icon-delete"
                aria-hidden="true"
              /></button
            ><button
              type="button"
              class="m-keyboard__key m-keyboard__key--confirm"
              @click="confirm"
            >
              确认
            </button>
          </div>
        </div>
        <div v-else class="m-keyboard__standard">
          <button
            v-for="key in digits.slice(0, 9)"
            :key="key"
            type="button"
            class="m-keyboard__key"
            @click="input(key)"
          >
            {{ key }}</button><button
            v-if="type === 'digit' || type === 'idcard'"
            type="button"
            class="m-keyboard__key m-keyboard__key--func"
            @click="input(type === 'digit' ? '.' : 'X')"
          >
            {{ type === "digit" ? "." : "X" }}</button
          ><span v-else class="m-keyboard__key m-keyboard__key--empty" /><button
            type="button"
            class="m-keyboard__key"
            @click="input(digits[9])"
          >
            {{ digits[9] }}</button
          ><button
            type="button"
            class="m-keyboard__key m-keyboard__key--func"
            aria-label="退格"
            @click="remove"
          >
            <i class="m-icon-glyph m-icon-delete" aria-hidden="true" />
          </button>
        </div>
      </section></div
  ></Teleport>
</template>

<style scoped lang="scss">
.m-keyboard {
  background-color: var(--m-keyboard-bg, var(--m-fill-color-1, #f2f3f5));
  color: var(--m-text-primary, #1f1f1f);
  padding-bottom: 6px;
  user-select: none;

  &__header {
    height: 40px;
    padding: 0 12px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: var(--m-bg-container, #ffffff);
    border-top: 0.5px solid var(--m-border-color, #e5e7eb);
    border-bottom: 0.5px solid var(--m-border-color, #e5e7eb);
  }

  &__safe {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    font-weight: 500;
    color: var(--m-text-secondary, #6b7280);
  }

  &__title {
    font-size: 13px;
    font-weight: 600;
    color: var(--m-text-primary, #1f1f1f);
  }

  &__close {
    min-width: 36px;
    height: 30px;
    display: inline-flex;
    align-items: center;
    justify-content: flex-end;
    color: var(--m-text-secondary, #6b7280);

    &--hover {
      opacity: 0.65;
    }
  }

  &__done {
    font-size: 14px;
    font-weight: 600;
    color: var(--m-primary-color, #2563eb);
  }

  /* 通用按键 */
  &__key {
    height: 50px;
    border-radius: 7px;
    background-color: var(--m-keyboard-key-bg, var(--m-bg-container, #ffffff));
    color: var(--m-text-primary, #1f1f1f);
    font-size: 20px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 0 rgb(0 0 0 / 8%);
    box-sizing: border-box;

    &--hover {
      background-color: var(--m-fill-color-2, #e5e7eb);
    }

    &--func {
      background-color: var(--m-fill-color-2, #e5e7eb);
      font-size: 14px;
    }

    &--empty {
      background-color: transparent;
      box-shadow: none;
    }

    &--span2 {
      grid-column: span 2;
    }

    &--span3 {
      grid-column: span 3;
    }

    &--plate {
      height: 41px;
      font-size: 15px;
      font-weight: 500;
    }

    &--delete {
      height: 50px;
    }

    &--confirm {
      flex: 1;
      height: auto;
      background-color: var(--m-primary-color, #2563eb);
      color: #ffffff;
      font-size: 16px;
      font-weight: 600;
      box-shadow: none;

      &-hover {
        opacity: 0.85;
      }
    }
  }

  /* compact 布局 */
  &__compact {
    display: flex;
    gap: 6px;
    padding: 7px;
  }

  &__compact-left {
    flex: 3;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
  }

  &__compact-right {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  /* standard 布局 */
  &__standard {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 6px;
    padding: 7px;
  }

  /* 车牌号布局 */
  &__plate {
    padding: 7px 5px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  &__plate-grid {
    display: grid;
    grid-template-columns: repeat(10, minmax(0, 1fr));
    gap: 4px;
  }

  &__plate-actions {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 6px;
  }
}

.keyboard-layer {
  position: absolute;
  inset: 0;
  z-index: 70;
  pointer-events: none;
}
.keyboard-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: var(--m-bg-overlay);
  pointer-events: auto;
}
.m-keyboard {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: auto;
  max-height: 75%;
  overflow: auto;
  padding-bottom: 20px;
}
.m-keyboard__key:active {
  background: var(--m-fill-color-2);
}
.m-keyboard__key--confirm:active {
  background: var(--m-primary-color);
  opacity: 0.85;
}
.keyboard-output {
  width: 100%;
  padding: 16px;
  text-align: left;
  min-height: 52px;
  border: 1px solid var(--m-border-color);
  border-radius: 8px;
  margin: 16px 0;
  font-size: 14px;
  word-break: break-all;
}
.keyboard-result {
  font-size: 12px;
  margin: 12px 0;
  color: var(--m-text-secondary);
}
.keyboard-scroll-note {
  padding-top: 24px;
  height: 550px;
  font-size: 12px;
  color: var(--m-text-placeholder);
}
.mp-cell input[type="number"] {
  width: 70px;
}
.m-keyboard__plate-grid button {
  min-width: 0;
  padding: 0;
  font-size: 14px;
}
.m-keyboard__key i {
  font-size: 21px;
}

.m-keyboard {
  background-color: var(--m-bg-elevated);
  background-image: linear-gradient(
    var(--m-keyboard-bg, var(--m-fill-color-1)),
    var(--m-keyboard-bg, var(--m-fill-color-1))
  );
}
</style>
