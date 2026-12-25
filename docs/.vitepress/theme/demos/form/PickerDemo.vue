<script setup lang="ts">
import { computed, ref } from 'vue';
import WheelColumns from './WheelColumns.vue';
import SelectorSheet from './SelectorSheet.vue';
const visible = ref(false),
  multi = ref(false),
  single = ref('hz'),
  province = ref('zj'),
  city = ref('hz');
const draft = ref(['hz']);
const cityOptions = [
  { label: '杭州', value: 'hz' },
  { label: '上海', value: 'sh' },
  { label: '不可选', value: 'off', disabled: true },
];
const provinces = [
  { label: '浙江', value: 'zj' },
  { label: '江苏', value: 'js' },
];
const cities: Record<string, { label: string; value: string }[]> = {
  zj: [
    { label: '杭州', value: 'hz' },
    { label: '宁波', value: 'nb' },
  ],
  js: [
    { label: '南京', value: 'nj' },
    { label: '苏州', value: 'sz' },
  ],
};
const columns = computed(() =>
  multi.value ? [provinces, cities[draft.value[0]] || cities.zj] : [cityOptions],
);
const singleLabel = computed(
  () => cityOptions.find((option) => option.value === single.value)?.label || '请选择',
);
const regionLabel = computed(() =>
  [
    provinces.find((option) => option.value === province.value)?.label,
    cities[province.value]?.find((option) => option.value === city.value)?.label,
  ]
    .filter(Boolean)
    .join(' / '),
);
function open(isMulti: boolean) {
  multi.value = isMulti;
  draft.value = isMulti ? [province.value, city.value] : [single.value];
  visible.value = true;
}
function change(index: number, optionIndex: number) {
  const option = columns.value[index]?.[optionIndex];
  if (!option || ('disabled' in option && option.disabled)) return;
  draft.value[index] = option.value;
  if (multi.value && index === 0) draft.value[1] = cities[option.value][0].value;
}
function confirm() {
  if (multi.value) {
    province.value = draft.value[0];
    city.value = draft.value[1];
  } else single.value = draft.value[0];
  visible.value = false;
}
</script>
<template>
  <section id="demo-single">
    <h3 class="m-demo-section-title">单列选择</h3>
    <div class="mp-cell-group">
      <button
        type="button"
        class="mp-cell is-clickable picker-cell"
        aria-haspopup="dialog"
        @click="open(false)"
      >
        <span>选择城市</span
        ><span class="picker-value"
          >{{ singleLabel
          }}<span class="m-icon-glyph m-icon-chevron-right" aria-hidden="true"
        /></span>
      </button>
    </div>
  </section>
  <section id="demo-region">
    <h3 class="m-demo-section-title">省市多列联动</h3>
    <div class="mp-cell-group">
      <button
        type="button"
        class="mp-cell is-clickable picker-cell"
        aria-haspopup="dialog"
        @click="open(true)"
      >
        <span>所在地区</span
        ><span class="picker-value"
          >{{ regionLabel
          }}<span class="m-icon-glyph m-icon-chevron-right" aria-hidden="true"
        /></span>
      </button>
    </div>
  </section>
  <SelectorSheet
    :visible="visible"
    :title="multi ? '选择省市' : '选择城市'"
    @cancel="visible = false"
    @confirm="confirm"
  >
    <WheelColumns
      :columns="columns"
      :indexes="
        columns.map((col, i) =>
          Math.max(
            0,
            col.findIndex((option) => option.value === draft[i]),
          ),
        )
      "
      @change="change"
    />
  </SelectorSheet>
</template>
<style scoped>
.picker-value {
  display: flex;
  align-items: center;
  gap: 6px;
  color: var(--m-text-secondary);
}
.picker-cell {
  border-radius: 9px;
  min-height: 48px;
}
</style>
