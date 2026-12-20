<script setup lang="ts">
import { computed, ref } from "vue";
import { textDisplay } from "../../../../../src/common/utils/text";
const types = [
  "default",
  "primary",
  "secondary",
  "muted",
  "success",
  "warning",
  "danger",
];
const amount = ref("1234567.89"),
  decimals = ref(2),
  split = ref(true),
  encrypt = ref(true),
  name = ref("张小明"),
  phone = "13800138000",
  date = ref("2024-02-29 12:34:56"),
  format = ref("YYYY年MM月DD日 HH:mm:ss"),
  message = ref(""),
  copyValue = "点击复制这段文本";
const price = computed(() =>
    textDisplay(amount.value, "price", false, "", "¥", decimals.value),
  ),
  phoneText = computed(
    () => textDisplay(phone, "phone", encrypt.value, "", "", 0).displayText,
  ),
  nameText = computed(
    () => textDisplay(name.value, "name", encrypt.value, "", "", 0).displayText,
  ),
  dateText = computed(
    () =>
      textDisplay(date.value, "date", false, format.value, "", 0).displayText,
  );
async function copy() {
  try {
    await navigator.clipboard.writeText(copyValue);
    message.value = "复制成功";
  } catch {
    message.value = "浏览器未允许复制";
  }
}
const long =
  "这是一段用于展示多行省略效果的文本，图标与文字保持同行对齐，并支持深浅色主题切换。".repeat(
    4,
  );
</script>
<template>
  <h3 class="mp-sec">七档语义色</h3>
  <div class="semantic-list">
    <span
      v-for="type in types"
      :key="type"
      class="m-text"
      :class="'m-text--' + type"
      >{{ type }}</span
    >
  </div>
  <h3 class="mp-sec">金额千分位与大小字同基线</h3>
  <label class="mp-cell"
    ><span>金额</span><input v-model="amount" aria-label="金额" /></label
  ><label class="mp-cell"
    ><span>小数位</span
    ><input
      v-model.number="decimals"
      aria-label="小数位"
      type="number"
      min="0"
      max="20" /></label
  ><label class="mp-cell"
    ><span>大小字精排</span><input v-model="split" type="checkbox"
  /></label>
  <div class="m-text m-text--tabular price-demo" aria-label="格式化金额">
    <span v-if="split && price.priceValid" class="m-text__price"
      ><span class="m-text__currency">¥</span
      ><span class="m-text__price-int">{{ price.priceInt }}</span
      ><span v-if="price.priceDec" class="m-text__price-dec">{{
        price.priceDec
      }}</span></span
    ><span v-else>{{ price.displayText }}</span>
  </div>
  <h3 class="mp-sec">手机号 / 姓名脱敏</h3>
  <label class="mp-cell"
    ><span>脱敏</span><input v-model="encrypt" type="checkbox" /></label
  ><button
    type="button"
    class="m-text m-text--primary phone-demo"
    @click="message = '模拟拨号：' + phone"
  >
    <i class="m-icon-glyph m-icon-phone" aria-hidden="true" /><span>{{
      phoneText
    }}</span></button
  ><label class="mp-cell"
    ><span>姓名</span><input v-model="name" aria-label="姓名"
  /></label>
  <div class="m-text name-demo">{{ nameText }}</div>
  <h3 class="mp-sec">日期格式化</h3>
  <label class="mp-cell"
    ><span>日期内容</span><input v-model="date" aria-label="日期内容" /></label
  ><label class="mp-cell"
    ><span>格式模板</span><input v-model="format" aria-label="格式模板"
  /></label>
  <div class="m-text date-demo">{{ dateText }}</div>
  <h3 class="mp-sec">多行省略、图标与复制</h3>
  <div class="m-text clamp-demo">
    <i class="m-icon-glyph m-icon-info m-text__icon" aria-hidden="true" /><span
      class="m-text__content m-text__content--clamp"
      style="-webkit-line-clamp: 2"
      >{{ long }}</span
    >
  </div>
  <button type="button" class="m-text copy-demo" @click="copy">
    <span style="user-select: text">{{ copyValue }}</span
    ><i class="m-icon-glyph m-icon-copy" aria-hidden="true" />
  </button>
  <div class="m-text m-text--line-through m-text--muted">已结束</div>
  <p class="text-result" role="status">{{ message }}</p>
</template>

<style scoped lang="scss">
.m-text {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: var(--m-text-font-size, 14px);
  line-height: var(--m-text-line-height, 1.5);
  color: var(--m-text-color, var(--m-text-primary, #1f1f1f));
  max-width: 100%;
  box-sizing: border-box;

  &--primary {
    color: var(--m-primary-color, #2563eb);
  }

  &--secondary {
    color: var(--m-text-secondary, #6b7280);
  }

  &--muted {
    color: var(--m-text-placeholder, #9ca3af);
  }

  &--success {
    color: var(--m-success-color, #10b981);
  }

  &--warning {
    color: var(--m-warning-color, #f59e0b);
  }

  &--danger {
    color: var(--m-danger-color, #ef4444);
  }

  &--bold {
    font-weight: 600;
  }

  &--tabular {
    font-variant-numeric: tabular-nums;
  }

  &--underline {
    text-decoration: underline;
  }

  &--line-through {
    text-decoration: line-through;
  }

  &--align-left {
    justify-content: flex-start;
    text-align: left;
  }

  &--align-center {
    justify-content: center;
    text-align: center;
  }

  &--align-right {
    justify-content: flex-end;
    text-align: right;
  }

  &--clamp {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &__body {
    word-break: break-word;
  }

  &__icon {
    flex-shrink: 0;
  }

  /* 金额大小字精排 */
  &__currency {
    font-size: 0.72em;
    font-weight: 600;
    align-self: baseline;
    margin-right: 1px;
  }

  &__price-int {
    font-size: 1.15em;
    font-weight: 700;
    line-height: 1.1;
  }

  &__price-dec {
    font-size: 0.76em;
    font-weight: 600;
    align-self: baseline;
  }
}

.m-text__content {
  min-width: 0;
  flex: 0 1 auto;
}
.m-text__content--clamp {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  overflow-wrap: anywhere;
}
.m-text__price {
  display: inline-flex;
  align-items: baseline;
  gap: 0;
  white-space: nowrap;
}
.m-text__body {
  white-space: pre-wrap;
}

.semantic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.price-demo {
  font-size: 26px;
  margin-top: 16px;
}
.phone-demo,
.name-demo,
.date-demo,
.copy-demo {
  margin-top: 12px;
}
.clamp-demo {
  width: 100%;
  font-size: 14px;
  line-height: 21px;
}
.text-result {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin-top: 16px;
}
.mp-cell input {
  max-width: 65%;
  min-width: 0;
}
</style>
