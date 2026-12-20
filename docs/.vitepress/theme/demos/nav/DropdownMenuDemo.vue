<script setup lang="ts">
import { computed, inject, nextTick, ref } from "vue";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey),
  bar = ref<HTMLElement>(),
  active = ref(-1),
  top = ref(0),
  category = ref("all"),
  sort = ref(0),
  stock = ref(false),
  free = ref(false),
  applied = ref("未筛选");
const groups: Array<
  Array<{ label: string; value: string | number; disabled?: boolean }>
> = [
  [
    { label: "全部商品", value: "all" },
    { label: "数码", value: "digital" },
    { label: "服饰", value: "clothes" },
    { label: "暂未开放", value: "disabled", disabled: true },
  ],
  [
    { label: "默认排序", value: 0 },
    { label: "价格升序", value: 1 },
    { label: "销量优先", value: 2 },
  ],
];
const titles = computed(() => [
  groups[0].find((o) => o.value === category.value)?.label,
  groups[1].find((o) => o.value === sort.value)?.label,
  "筛选",
  "禁用",
]);
async function toggle(index: number) {
  if (index === 3) return;
  if (active.value === index) {
    active.value = -1;
    return;
  }
  await nextTick();
  const rect = bar.value?.getBoundingClientRect(),
    parent = screen?.value?.getBoundingClientRect();
  if (rect && parent) {
    top.value =
      (rect.bottom - parent.top) *
      (screen!.value!.offsetHeight / parent.height);
    active.value = index;
  }
}
function select(value: string | number) {
  if (active.value === 0) category.value = String(value);
  else sort.value = Number(value);
  active.value = -1;
}
function confirm() {
  applied.value =
    [stock.value ? "有货" : "", free.value ? "包邮" : ""]
      .filter(Boolean)
      .join(" / ") || "不限";
  active.value = -1;
}
</script>
<template>
  <h3 class="mp-sec">双列单选与自定义筛选</h3>
  <div ref="bar" class="dropdown-bar">
    <button
      v-for="(title, index) in titles"
      :key="index"
      type="button"
      :disabled="index === 3"
      :aria-expanded="active === index"
      :class="{ active: active === index }"
      @click="toggle(index)"
    >
      {{ title
      }}<i class="m-icon-glyph m-icon-chevron-down" aria-hidden="true" />
    </button>
  </div>
  <p class="dropdown-result">
    分类：{{ category }} · 排序：{{ sort }}<br />筛选：{{ applied }}
  </p>
  <p class="dropdown-hint">点击菜单，面板从菜单栏底边展开。</p>
  <Teleport v-if="screen" :to="screen"
    ><Transition name="dropdown"
      ><div
        v-if="active >= 0"
        class="dropdown-layer"
        :style="{ top: top + 'px' }"
        @keydown.esc="active = -1"
      >
        <button
          class="dropdown-overlay"
          type="button"
          aria-label="关闭下拉菜单"
          @click="active = -1"
        />
        <section
          class="dropdown-panel"
          role="dialog"
          :aria-label="String(titles[active])"
          aria-modal="true"
        >
          <template v-if="active < 2"
            ><button
              v-for="option in groups[active]"
              :key="option.value"
              type="button"
              class="dropdown-option"
              :disabled="option.disabled"
              :aria-pressed="option.value === (active === 0 ? category : sort)"
              @click="select(option.value)"
            >
              <span>{{ option.label }}</span><i
                v-if="option.value === (active === 0 ? category : sort)"
                class="m-icon-glyph m-icon-check"
                aria-hidden="true"
              /></button
          ></template>
          <div v-else class="dropdown-filter">
            <label class="mp-cell"
              ><span>仅看有货</span
              ><input v-model="stock" type="checkbox" /></label
            ><label class="mp-cell"
              ><span>包邮</span><input v-model="free" type="checkbox"
            /></label>
            <div class="mp-wrap-row">
              <button
                class="mp-btn mp-btn--default"
                type="button"
                @click="
                  stock = false;
                  free = false;
                "
              >
                重置</button
              ><button
                class="mp-btn mp-btn--primary"
                type="button"
                @click="confirm"
              >
                确认
              </button>
            </div>
          </div>
        </section>
      </div></Transition
    ></Teleport
  >
</template>
<style scoped>
.dropdown-bar {
  display: flex;
  height: 44px;
  background: var(--m-bg-container);
  border-bottom: 1px solid var(--m-border-color);
}
.dropdown-bar button {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  font-size: 13px;
  white-space: nowrap;
}
.dropdown-bar button.active {
  color: var(--m-primary-color);
}
button:disabled {
  color: var(--m-disabled-text);
}
.dropdown-bar button.active i {
  transform: rotate(180deg);
}
.dropdown-result,
.dropdown-hint {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 20px;
  line-height: 1.8;
}
.dropdown-layer {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 60;
  overflow: hidden;
}
.dropdown-overlay {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  background: var(--m-bg-overlay);
}
.dropdown-panel {
  position: relative;
  z-index: 1;
  background: var(--m-bg-container);
  max-height: 65%;
  overflow: auto;
  border-radius: 0 0 12px 12px;
}
.dropdown-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  height: 46px;
  padding: 0 16px;
  border-bottom: 1px solid var(--m-border-color);
  font-size: 14px;
}
.dropdown-option[aria-pressed="true"] {
  color: var(--m-primary-color);
  font-weight: 600;
}
.dropdown-filter {
  padding: 16px;
}
.dropdown-filter .mp-wrap-row {
  margin-top: 16px;
}
.dropdown-enter-active,
.dropdown-leave-active {
  transition: opacity 220ms;
}
.dropdown-enter-active .dropdown-panel,
.dropdown-leave-active .dropdown-panel {
  transition: transform 220ms;
}
.dropdown-enter-from,
.dropdown-leave-to {
  opacity: 0;
}
.dropdown-enter-from .dropdown-panel,
.dropdown-leave-to .dropdown-panel {
  transform: translateY(-100%);
}
</style>
