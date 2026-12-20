<script setup lang="ts">
import { ref, useId } from "vue";
const id = useId();
const values = ref(["a", "a", "a", "a", "a"]);
const groups = [
  { title: "精致小圆点", kind: "dot", horizontal: false, square: false },
  { title: "对勾单选", kind: "check", horizontal: false, square: true },
  { title: "水平排列", kind: "dot", horizontal: true, square: false },
  { title: "描边按钮组", kind: "outline", horizontal: true, square: false },
  { title: "实心按钮组", kind: "solid", horizontal: true, square: false },
];
const options = [
  { value: "a", label: "选项 A" },
  { value: "b", label: "选项 B" },
  { value: "c", label: "禁用选项", disabled: true },
];
</script>
<template>
  <template v-for="(group, index) in groups" :key="group.title">
    <h3 class="mp-sec">{{ group.title }}</h3>
    <fieldset
      class="radio-demo"
      :class="{
        horizontal: group.horizontal,
        buttons: group.kind === 'outline' || group.kind === 'solid',
      }"
      :aria-label="group.title"
    >
      <label
        v-for="option in options"
        :key="option.value"
        class="radio-choice"
        :class="[
          group.kind,
          {
            checked: values[index] === option.value,
            disabled: option.disabled,
          },
        ]"
      >
        <input
          v-model="values[index]"
          class="radio-mark"
          :class="[group.kind, { square: group.square }]"
          type="radio"
          :name="`${id}-${index}`"
          :value="option.value"
          :disabled="option.disabled"
        />
        <span>{{ option.label }}</span>
      </label>
    </fieldset>
  </template>
</template>
<style scoped>
.radio-demo {
  border: 0;
  padding: 0;
  margin: 0;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.horizontal {
  flex-direction: row;
  flex-wrap: wrap;
}
.radio-choice {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}
.radio-mark {
  appearance: none;
  display: grid;
  place-content: center;
  width: 19px;
  height: 19px;
  border: 1px solid var(--m-border-level-2-color);
  border-radius: 50%;
  background: var(--m-bg-container);
  flex: none;
}
.radio-mark:checked {
  background: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
.radio-mark::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: white;
  transform: scale(0);
  transition: transform 180ms var(--m-motion-ease-spring);
}
.radio-mark:checked::before {
  transform: scale(1);
}
.radio-mark.square {
  border-radius: 5px;
}
.radio-mark.check::before {
  content: "";
  width: 12px;
  height: 12px;
  color: white;
  background: currentcolor;
  -webkit-mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  mask-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Cpath fill='none' stroke='%23000' stroke-width='2.3' stroke-linecap='round' stroke-linejoin='round' d='M3 8.4l3.2 3.2L13 4.6'/%3E%3C/svg%3E");
  -webkit-mask-repeat: no-repeat;
  mask-repeat: no-repeat;
  -webkit-mask-position: center;
  mask-position: center;
  -webkit-mask-size: contain;
  mask-size: contain;
  transform: scale(0.5);
  opacity: 0;
  transition:
    transform 180ms var(--m-motion-ease-spring),
    opacity 120ms;
}
.radio-mark.check:checked::before {
  transform: scale(1);
  opacity: 1;
}
.radio-mark:disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
}
.radio-mark:disabled::before {
  color: var(--m-disabled-text);
  background: var(--m-disabled-text);
}
.disabled {
  color: var(--m-disabled-text);
}
.buttons {
  flex-wrap: nowrap;
  gap: 0;
}
.buttons .radio-choice {
  position: relative;
  display: flex;
  flex: 1;
  justify-content: center;
  height: 34px;
  padding: 0 8px;
  border: 1px solid var(--m-border-level-2-color);
  background: var(--m-bg-container);
  font-size: 13px;
}
.buttons .radio-choice + .radio-choice {
  margin-left: -1px;
}
.buttons .radio-choice:first-child {
  border-radius: 7px 0 0 7px;
}
.buttons .radio-choice:last-child {
  border-radius: 0 7px 7px 0;
}
.buttons input {
  position: absolute;
  opacity: 0;
  width: 1px;
  height: 1px;
}
.buttons .checked {
  z-index: 1;
  color: var(--m-primary-color);
  border-color: var(--m-primary-color);
}
.buttons .solid.checked {
  color: white;
  background: var(--m-primary-color);
}
.buttons .disabled {
  background: var(--m-disabled-bg);
  border-color: var(--m-disabled-border);
  color: var(--m-disabled-text);
}
.buttons .radio-choice:focus-within {
  outline: 2px solid var(--m-primary-focus-ring);
  outline-offset: 2px;
}
</style>
