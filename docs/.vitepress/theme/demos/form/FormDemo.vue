<script setup lang="ts">
import {
  ref,
  reactive,
  inject,
  onBeforeUnmount,
  useId,
  watch,
  nextTick,
} from "vue";
import { validateRules } from "../../../../../src/form/validator";
import type { MFormRules } from "../../../../../src/form/types";
import {
  buildDateState,
  type DateParts,
} from "../../../../../src/common/utils/date-picker";
import { demoToastKey } from "../context";
import CodeInputField from "./CodeInputField.vue";
import SelectorSheet from "./SelectorSheet.vue";
import WheelColumns from "./WheelColumns.vue";
import CascaderPanel from "./CascaderPanel.vue";
import type { CascadeNode } from "./cascader-types";
const id = useId(),
  toast = inject(demoToastKey);
const initial = () => ({
  username: "",
  code: "",
  notify: true,
  gender: "",
  tags: [] as string[],
  count: 1,
  score: 0,
  budget: 50,
  city: "",
  birthday: "",
  region: "",
  files: [] as { name: string; url: string }[],
  remark: "",
});
const form = ref(initial()),
  disabled = ref(false),
  horizontal = ref(false),
  shake = ref(false),
  submitted = ref(false),
  errors = ref<Record<string, string>>({}),
  root = ref<HTMLElement>();
const fields = [
  { key: "username", label: "姓名" },
  { key: "code", label: "验证码" },
  { key: "notify", label: "接收通知" },
  { key: "gender", label: "性别" },
  { key: "tags", label: "兴趣标签" },
  { key: "count", label: "购买数量" },
  { key: "score", label: "服务评分" },
  { key: "budget", label: "预算比例" },
  { key: "city", label: "所在城市" },
  { key: "birthday", label: "出生日期" },
  { key: "region", label: "收货地址" },
  { key: "files", label: "附件凭证" },
  { key: "remark", label: "备注说明" },
] as const;
const submitting = ref(false);
const groups = [
  {
    index: "01",
    title: "基础输入与异步校验",
    keys: ["username", "code", "remark"],
  },
  {
    index: "02",
    title: "开关与点选控件",
    keys: ["notify", "gender", "tags", "count", "score", "budget"],
  },
  {
    index: "03",
    title: "弹层选择与上传",
    keys: ["city", "birthday", "region", "files"],
  },
];
const required = [
  "username",
  "code",
  "gender",
  "tags",
  "score",
  "city",
  "birthday",
  "region",
];
const rules: MFormRules = {
  username: [
    { required: true, message: "请输入姓名" },
    { max: 50 },
    {
      validator: async (value) => {
        await new Promise((resolve) => setTimeout(resolve, 240));
        return value === "已存在" ? "姓名已存在，请更换" : true;
      },
    },
  ],
  code: [
    { required: true, message: "请输入验证码" },
    { pattern: /^\d{4}$/, message: "请输入 4 位数字验证码" },
  ],
  gender: [{ required: true, message: "请选择性别" }],
  tags: [{ required: true, message: "请选择兴趣标签" }],
  count: [{ min: 1, max: 10 }],
  score: [{ min: 1, message: "请为服务评分" }],
  budget: [{ min: 0, max: 100 }],
  city: [{ required: true, message: "请选择城市" }],
  birthday: [{ required: true, message: "请选择出生日期" }],
  region: [{ required: true, message: "请选择收货地址" }],
  remark: [{ max: 120 }],
};
let revision = 0;
async function validate() {
  const current = ++revision,
    model = { ...form.value },
    next: Record<string, string> = {};
  for (const field of fields)
    next[field.key] = await validateRules(
      model[field.key],
      rules[field.key] || [],
      model,
      field.label,
    );
  if (current === revision) errors.value = next;
  return current === revision ? next : null;
}
watch(
  form,
  () => {
    if (submitted.value) void validate();
  },
  { deep: true },
);
async function submit() {
  if (disabled.value) return;
  submitting.value = true;
  submitted.value = true;
  const next = await validate();
  submitting.value = false;
  if (!next) return;
  const first = fields.find((f) => next[f.key]);
  if (first) {
    await nextTick();
    const el = root.value?.querySelector<HTMLElement>(
      `[data-field="${first.key}"]`,
    );
    el?.scrollIntoView({ block: "center", behavior: "smooth" });
    if (
      shake.value &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      el?.animate(
        [
          { transform: "translateX(0)" },
          { transform: "translateX(-3px)" },
          { transform: "translateX(3px)" },
          { transform: "translateX(0)" },
        ],
        { duration: 320 },
      );
    toast?.("请修正表单", "error");
  } else toast?.("校验通过", "success");
}
function clear() {
  submitting.value = false;
  revision++;
  errors.value = {};
  submitted.value = false;
}
function cleanup() {
  form.value.files.forEach((file) => URL.revokeObjectURL(file.url));
}
function reset() {
  clear();
  cleanup();
  form.value = initial();
  picker.value = "";
  path.value = [];
}
function filesChanged(e: Event) {
  if (disabled.value) return;
  const target = e.target as HTMLInputElement;
  const files = Array.from(target.files || []).slice(
    0,
    Math.max(0, 3 - form.value.files.length),
  );
  form.value.files.push(
    ...files.map((file) => ({
      name: file.name,
      url: URL.createObjectURL(file),
    })),
  );
  target.value = "";
}
function remove(index: number) {
  if (disabled.value) return;
  URL.revokeObjectURL(form.value.files[index].url);
  form.value.files.splice(index, 1);
}
const picker = ref(""),
  cities = [
    { label: "杭州", value: "杭州" },
    { label: "上海", value: "上海" },
    { label: "南京", value: "南京" },
  ],
  cityDraft = ref("杭州");
const dateConfig = () => ({
  mode: "date",
  value: form.value.birthday || "1990-01-01",
  startYear: 1900,
  endYear: 2030,
  start: "",
  end: "",
});
const date = ref(buildDateState(dateConfig()));
const regions: CascadeNode[] = [
  {
    label: "浙江",
    value: "zj",
    children: [
      {
        label: "杭州",
        value: "hz",
        children: [
          { label: "西湖区", value: "xh", leaf: true },
          { label: "滨江区", value: "bj", leaf: true },
        ],
      },
    ],
  },
  {
    label: "江苏",
    value: "js",
    children: [
      {
        label: "南京",
        value: "nj",
        children: [{ label: "玄武区", value: "xw", leaf: true }],
      },
    ],
  },
];
const path = ref<CascadeNode[]>([]),
  active = ref(0);
function open(key: string) {
  if (disabled.value) return;
  if (key === "city") cityDraft.value = form.value.city || "杭州";
  if (key === "birthday") date.value = buildDateState(dateConfig());
  if (key === "region") {
    path.value = [];
    active.value = 0;
  }
  picker.value = key;
}
function chooseRegion(node: CascadeNode) {
  if (disabled.value) return;
  path.value = path.value.slice(0, active.value);
  path.value.push(node);
  if (node.children?.length) active.value++;
  else {
    form.value.region = path.value.map((n) => n.label).join(" / ");
    picker.value = "";
  }
}
function dateChange(column: number, index: number) {
  const parts = [...date.value.parts] as DateParts;
  parts[date.value.fields[column]] = date.value.columns[column][index].value;
  date.value = buildDateState(dateConfig(), parts);
}
function confirm() {
  if (disabled.value) return;
  if (picker.value === "city") form.value.city = cityDraft.value;
  if (picker.value === "birthday") form.value.birthday = date.value.value;
  picker.value = "";
}
watch(disabled, (value) => {
  if (value) picker.value = "";
});
onBeforeUnmount(() => {
  revision++;
  cleanup();
});
</script>
<template>
  <form ref="root" class="demo-form" novalidate @submit.prevent="submit">
    <fieldset :disabled="disabled">
      <section
        v-for="group in groups"
        :key="group.index"
        class="form-demo-group"
      >
        <h3 class="mp-sec">{{ group.index }} {{ group.title }}</h3>
        <div class="form-demo-card">
          <div
            v-for="field in fields.filter((field) =>
              group.keys.includes(field.key),
            )"
            :key="field.key"
            class="demo-form-item"
            :data-field="field.key"
            :class="{ invalid: errors[field.key] }"
          >
            <label :for="`${id}-${field.key}`"
              >{{ field.label
              }}<span v-if="required.includes(field.key)"> *</span></label
            >
            <div class="demo-control">
              <input
                v-if="field.key === 'username'"
                :id="`${id}-${field.key}`"
                v-model="form.username"
                class="form-input"
                aria-label="姓名"
                placeholder="请输入姓名"
              />
              <CodeInputField
                v-else-if="field.key === 'code'"
                v-model="form.code"
                size="small"
                :length="4"
                formatter="number"
                :disabled="disabled"
                label="验证码"
              />
              <input
                v-else-if="field.key === 'notify'"
                :id="`${id}-${field.key}`"
                v-model="form.notify"
                type="checkbox"
                role="switch"
                aria-label="接收通知"
              />
              <div v-else-if="field.key === 'gender'" class="choices">
                <label
                  ><input
                    v-model="form.gender"
                    type="radio"
                    :name="id + 'gender'"
                    value="male"
                  />男</label
                ><label
                  ><input
                    v-model="form.gender"
                    type="radio"
                    :name="id + 'gender'"
                    value="female"
                  />女</label
                >
              </div>
              <div v-else-if="field.key === 'tags'" class="choices">
                <label
                  v-for="(label, key) in {
                    ui: '设计',
                    code: '开发',
                    photo: '摄影',
                  }"
                  :key="key"
                  ><input v-model="form.tags" type="checkbox" :value="key" />{{
                    label
                  }}</label
                >
              </div>
              <div v-else-if="field.key === 'count'" class="stepper">
                <button
                  type="button"
                  aria-label="减少数量"
                  :disabled="disabled || form.count <= 1"
                  @click="form.count--"
                >
                  −</button
                ><input
                  :id="`${id}-${field.key}`"
                  v-model.number="form.count"
                  type="number"
                  min="1"
                  max="10"
                  aria-label="购买数量"
                /><button
                  type="button"
                  aria-label="增加数量"
                  :disabled="disabled || form.count >= 10"
                  @click="form.count++"
                >
                  ＋
                </button>
              </div>
              <div v-else-if="field.key === 'score'" class="rate">
                <button
                  v-for="n in 5"
                  :key="n"
                  type="button"
                  :aria-label="`评分 ${n}`"
                  :aria-pressed="form.score === n"
                  :class="{ chosen: n <= form.score }"
                  @click="form.score = n"
                >
                  ★
                </button>
              </div>
              <div v-else-if="field.key === 'budget'">
                <input
                  :id="`${id}-${field.key}`"
                  v-model.number="form.budget"
                  type="range"
                  min="0"
                  max="100"
                  aria-label="预算比例"
                /><span>{{ form.budget }}%</span>
              </div>
              <button
                v-else-if="['city', 'birthday', 'region'].includes(field.key)"
                :id="`${id}-${field.key}`"
                type="button"
                class="picker-trigger"
                @click="open(field.key)"
              >
                {{
                  form[field.key as "city" | "birthday" | "region"] || "请选择"
                }}<span>›</span>
              </button>
              <div v-else-if="field.key === 'files'" class="files">
                <label class="file-add"
                  >添加附件（最多 3 张）<input
                    :id="`${id}-${field.key}`"
                    type="file"
                    accept="image/*"
                    multiple
                    :disabled="disabled || form.files.length >= 3"
                    aria-label="添加附件"
                    @change="filesChanged"
                /></label>
                <div v-for="(file, i) in form.files" :key="file.url">
                  <img :src="file.url" :alt="file.name" /><button
                    type="button"
                    :aria-label="`删除附件 ${i + 1}`"
                    @click="remove(i)"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div v-else-if="field.key === 'remark'">
                <textarea
                  :id="`${id}-${field.key}`"
                  v-model="form.remark"
                  maxlength="120"
                  aria-label="备注说明"
                  placeholder="请输入补充说明"
                /><small>{{ form.remark.length }} / 120</small>
              </div>
              <p v-if="errors[field.key]" class="form-error" role="alert">
                {{ errors[field.key] }}
              </p>
            </div>
          </div>
          <template v-if="group.index === '01'"
            ><p class="form-demo-hint">
              姓名填「已存在」可体验本地异步校验；提交统一校验 01–03 组。
            </p>
            <div class="mp-wrap-row">
              <button
                type="submit"
                class="mp-btn mp-btn--primary"
                :disabled="disabled || submitting"
              >
                {{ submitting ? "校验中…" : "提交校验" }}</button><button
                type="button"
                class="mp-btn mp-btn--default"
                @click="reset"
              >
                重置
              </button>
            </div></template
          >
        </div>
      </section>
    </fieldset>
  </form>
  <section class="form-demo-group">
    <h3 class="mp-sec">04 布局方向与全局禁用</h3>
    <div class="form-demo-card">
      <div class="layout-segmented" role="group" aria-label="布局方向">
        <button
          v-for="(label, key) in { horizontal: '横向', vertical: '纵向' }"
          :key="key"
          type="button"
          :aria-pressed="horizontal === (key === 'horizontal')"
          @click="horizontal = key === 'horizontal'"
        >
          {{ label }}
        </button>
      </div>
      <label class="mp-cell"
        >全局禁用<input v-model="disabled" type="checkbox"
      /></label>
      <fieldset :disabled="disabled" :class="{ horizontal }" class="demo-mini">
        <div class="demo-form-item">
          <label>姓名</label
          ><input
            v-model="form.username"
            class="form-input"
            aria-label="布局演示姓名"
          />
        </div>
        <div class="demo-form-item">
          <label>验证码</label
          ><CodeInputField
            v-model="form.code"
            size="small"
            :length="4"
            formatter="number"
            :disabled="disabled"
            label="布局演示验证码"
          />
        </div>
      </fieldset>
      <button type="button" class="mp-btn mp-btn--default" @click="clear">
        清除错误
      </button>
    </div>
  </section>

  <SelectorSheet
    :visible="Boolean(picker)"
    :title="
      picker === 'city'
        ? '选择城市'
        : picker === 'birthday'
          ? '出生日期'
          : '收货地址'
    "
    :confirm="picker !== 'region'"
    @cancel="picker = ''"
    @confirm="confirm"
    ><WheelColumns
      v-if="picker === 'city'"
      :columns="[cities]"
      :indexes="[
        Math.max(
          0,
          cities.findIndex((c) => c.value === cityDraft),
        ),
      ]"
      @change="(_, index) => (cityDraft = cities[index].value)" /><WheelColumns
      v-else-if="picker === 'birthday'"
      :columns="date.columns"
      :indexes="date.selectedIndexes"
      @change="dateChange" /><CascaderPanel
      v-else-if="picker === 'region'"
      :options="regions"
      :path="path"
      :active="active"
      theme="step"
      @active="active = $event"
      @select="chooseRegion"
  /></SelectorSheet>
</template>
<style scoped>
.demo-form {
  padding: 0;
}
.demo-form fieldset {
  border: 0;
  padding: 0;
  min-width: 0;
}
.demo-form-item {
  min-width: 0;
  display: grid;
  gap: 8px;
  margin-bottom: 18px;
  font-size: 13px;
  border-bottom: 1px solid var(--m-border-color);
  padding-bottom: 12px;
}
.demo-form-item > label {
  font-weight: 600;
}
.demo-form-item > label span,
.form-error {
  color: var(--m-danger-color);
}
.demo-control {
  min-width: 0;
  overflow: hidden;
}
.horizontal .demo-form-item {
  grid-template-columns: 70px minmax(0, 1fr);
  align-items: start;
}
.form-input,
textarea {
  display: block;
  width: 100%;
  min-width: 0;
  padding: 10px;
  border: 1px solid var(--m-border-color);
  border-radius: 9px;
  background: var(--m-bg-container);
  color: var(--m-text-primary);
  font: inherit;
  caret-color: var(--m-text-primary);
}
textarea {
  height: 100px;
  resize: vertical;
}
.invalid .form-input,
.invalid textarea {
  border-color: var(--m-danger-color);
}
.choices {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}
.choices label {
  display: flex;
  gap: 4px;
  align-items: center;
}
.stepper {
  display: flex;
}
.stepper button {
  width: 30px;
  background: var(--m-fill-color-1);
  border-radius: 6px;
}
.stepper input {
  width: 50px;
  text-align: center;
  border: 1px solid var(--m-border-color);
}
.rate {
  display: flex;
  gap: 4px;
  font-size: 25px;
  color: var(--m-text-placeholder);
}
.rate .chosen {
  color: var(--m-primary-color);
}
input[type="range"] {
  width: 100%;
  accent-color: var(--m-primary-color);
}
.picker-trigger {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 40px;
  text-align: left;
}
.files {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}
.file-add {
  font-size: 12px;
}
.file-add input {
  display: block;
  max-width: 180px;
}
.files > div {
  position: relative;
}
.files img {
  width: 60px;
  height: 60px;
  object-fit: cover;
  border-radius: 6px;
}
.files button {
  position: absolute;
  right: 0;
  top: 0;
  background: var(--m-bg-container);
  border-radius: 50%;
  width: 20px;
}
.form-error {
  font-size: 12px;
  margin-top: 5px;
}
small {
  font-size: 11px;
  color: var(--m-text-secondary);
}
button:disabled,
input:disabled,
fieldset:disabled {
  opacity: 0.55;
}
</style>

<style scoped>
.form-demo-group {
  margin-bottom: 18px;
}
.form-demo-card {
  padding: 12px;
  border-radius: 12px;
  background: var(--m-bg-container);
  overflow: hidden;
}
.form-demo-hint {
  font-size: 11px;
  color: var(--m-text-secondary);
  margin: 12px 0;
}
.layout-segmented {
  display: flex;
  border-radius: 10px;
  padding: 4px;
  background: var(--m-fill-color-1);
  gap: 4px;
}
.layout-segmented button {
  flex: 1;
  padding: 8px;
  border-radius: 8px;
}
.layout-segmented button[aria-pressed="true"] {
  background: var(--m-bg-container);
  color: var(--m-primary-color);
  font-weight: 600;
}
.demo-mini {
  border: 0;
  padding: 0;
  min-width: 0;
}
.demo-mini .demo-form-item > input {
  width: 100%;
  min-width: 0;
}
.demo-mini .m-code-input {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
}
.demo-mini .demo-form-item {
  grid-template-columns: 1fr;
}
.demo-mini.horizontal .demo-form-item {
  grid-template-columns: 70px minmax(0, 1fr);
}
.file-add {
  max-width: 100%;
}
.file-add input {
  max-width: 100%;
}
</style>
