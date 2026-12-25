<script setup lang="ts">
import { inject } from 'vue';
import { textDisplay } from '../../../../../src/common/utils/text';
import { demoToastKey } from '../context';
const toast = inject(demoToastKey);
const types = [
  { type: 'default', label: '默认文本' },
  { type: 'primary', label: '主色文本' },
  { type: 'secondary', label: '次要文本' },
  { type: 'muted', label: '弱化文本' },
  { type: 'success', label: '成功文本' },
  { type: 'warning', label: '警告文本' },
  { type: 'danger', label: '危险文本' },
];
const price = textDisplay('1234567.89', 'price', false, '', '¥', 2);
const phone = '13800138000',
  phoneText = textDisplay(phone, 'phone', true, '', '', 0).displayText,
  nameText = textDisplay('张小明', 'name', true, '', '', 0).displayText;
const copyValue = '点击复制这段订单号：MH20261221';
const long = '这是一段较长的说明文本，超出两行后将自动截断并展示省略号。'.repeat(4);
async function copy() {
  try {
    await navigator.clipboard.writeText(copyValue);
    toast?.('复制成功', 'success');
  } catch {
    toast?.('浏览器未允许复制', 'error');
  }
}
</script>
<template>
  <h3 class="m-demo-section-title">语义色</h3>
  <div class="mp-card semantic-list">
    <span
      v-for="item in types"
      :key="item.type"
      class="m-text"
      :class="'m-text--' + item.type"
      >{{ item.label }}</span
    >
  </div>
  <h3 class="m-demo-section-title">金额格式化</h3>
  <div class="mp-card">
    <p class="amount-label">常规金额</p>
    <div class="m-text m-text--tabular" aria-label="常规金额">
      {{ price.displayText }}
    </div>
    <p class="amount-label">大小字同基线</p>
    <div class="m-text m-text--tabular price-demo" aria-label="大小字同基线金额">
      <span class="m-text__price"
        ><span class="m-text__currency">¥</span
        ><span class="m-text__price-int">{{ price.priceInt }}</span
        ><span class="m-text__price-dec">{{ price.priceDec }}</span></span
      >
    </div>
  </div>
  <h3 class="m-demo-section-title">手机号与姓名脱敏</h3>
  <div class="mp-card">
    <button
      type="button"
      class="m-text m-text--primary phone-demo"
      @click="toast?.('模拟拨号：' + phone)"
    >
      {{ phoneText }}
    </button>
    <div class="m-text name-demo">{{ nameText }}</div>
  </div>
  <h3 class="m-demo-section-title">多行省略与复制</h3>
  <div class="mp-card">
    <div class="m-text clamp-demo">
      <span
        class="m-text__content m-text__content--clamp"
        style="-webkit-line-clamp: 2"
        >{{ long }}</span
      >
    </div>
    <button type="button" class="m-text m-text--primary copy-demo" @click="copy">
      {{ copyValue }}<i class="m-icon-glyph m-icon-copy" aria-hidden="true" />
    </button>
  </div>
</template>
<style scoped>
.m-text {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
  color: var(--m-text-primary);
}
.m-text--primary {
  color: var(--m-primary-color);
}
.m-text--secondary {
  color: var(--m-text-secondary);
}
.m-text--muted {
  color: var(--m-text-placeholder);
}
.m-text--success {
  color: var(--m-success-color);
}
.m-text--warning {
  color: var(--m-warning-color);
}
.m-text--danger {
  color: var(--m-danger-color);
}
.m-text--tabular {
  font-variant-numeric: tabular-nums;
}
.semantic-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.amount-label {
  font-size: 12px;
  color: var(--m-text-secondary);
  margin: 12px 0 5px;
}
.price-demo {
  font-size: 24px;
}
.m-text__price {
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
}
.m-text__currency {
  font-size: 0.72em;
  font-weight: 600;
  margin-right: 1px;
}
.m-text__price-int {
  font-size: 1.15em;
  font-weight: 700;
  line-height: 1.1;
}
.m-text__price-dec {
  font-size: 0.76em;
  font-weight: 600;
}
.name-demo {
  display: block;
  margin-top: 12px;
}
.clamp-demo {
  width: 100%;
  line-height: 21px;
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
.copy-demo {
  margin-top: 12px;
}
</style>
