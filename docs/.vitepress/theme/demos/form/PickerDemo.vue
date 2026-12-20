<script setup lang="ts">
import { computed, ref } from "vue";
import WheelColumns from "./WheelColumns.vue";
import SelectorSheet from "./SelectorSheet.vue";
const visible = ref(false),
  multi = ref(false),
  single = ref("hz"),
  province = ref("zj"),
  city = ref("hz");
const draft = ref(["hz"]);
const provinces = [
  { label: "浙江", value: "zj" },
  { label: "江苏", value: "js" },
];
const cities = {
  zj: [
    { label: "杭州", value: "hz" },
    { label: "宁波", value: "nb" },
  ],
  js: [
    { label: "南京", value: "nj" },
    { label: "苏州", value: "sz" },
  ],
};
const columns = computed(() =>
  multi.value
    ? [provinces, cities[draft.value[0] as "zj" | "js"]]
    : [
        [
          { label: "杭州", value: "hz" },
          { label: "上海", value: "sh" },
          { label: "不可选", value: "off", disabled: true },
        ],
      ],
);
function open(isMulti: boolean) {
  multi.value = isMulti;
  draft.value = isMulti ? [province.value, city.value] : [single.value];
  visible.value = true;
}
function change(index: number, optionIndex: number) {
  draft.value[index] = columns.value[index][optionIndex].value;
  if (multi.value && index === 0)
    draft.value[1] = cities[draft.value[0] as "zj" | "js"][0].value;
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
  <h3 class="mp-sec">单列城市</h3>
  <button type="button" class="mp-btn mp-btn--primary" @click="open(false)">
    选择城市
  </button>
  <p class="picker-result">已确认：{{ single }}</p>
  <h3 class="mp-sec">省市多列联动</h3>
  <button type="button" class="mp-btn mp-btn--primary" @click="open(true)">
    选择省市
  </button>
  <p class="picker-result">已确认：{{ province }} / {{ city }}</p>
  <SelectorSheet
    :visible="visible"
    :title="multi ? '省市联动' : '单列城市'"
    @cancel="visible = false"
    @confirm="confirm"
  >
    <WheelColumns
      :columns="columns"
      :indexes="
        columns.map((col, i) =>
          Math.max(
            0,
            col.findIndex((opt) => opt.value === draft[i]),
          ),
        )
      "
      @change="change"
  /></SelectorSheet>
</template>
<style scoped>
.picker-columns {
  display: flex;
  padding: 32px 12px;
  gap: 10px;
}
.picker-columns label {
  flex: 1;
  min-width: 0;
  font-size: 12px;
  color: var(--m-text-secondary);
}
select {
  display: block;
  width: 100%;
  padding: 14px 4px;
  margin-top: 8px;
  text-align: center;
  border: 1px solid var(--m-border-color);
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  font-size: 15px;
}
.picker-result {
  margin-top: 10px;
  font-size: 13px;
  color: var(--m-text-secondary);
}
</style>
