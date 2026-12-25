# Text 文本

提供七档语义色、金额千分位与大小字同基线、手机号/姓名脱敏、拨号与一键复制能力。

## 引入

```json
{
  "usingComponents": {
    "m-text": "maple-weapp/text/index"
  }
}
```

## 代码演示

### 语义色

通过 `type` 设置文本语义色，支持 `default`、`primary`、`secondary`、`muted`、`success`、`warning`、`danger`。

```xml
<m-text text="默认文本" />
<m-text
  type="primary"
  text="主色文本"
/>
<m-text
  type="secondary"
  text="次要文本"
/>
<m-text
  type="muted"
  text="弱化文本"
/>
<m-text
  type="success"
  text="成功文本"
/>
<m-text
  type="warning"
  text="警告文本"
/>
<m-text
  type="danger"
  text="危险文本"
/>
```

### 金额格式化

设置 `mode="price"` 自动格式化千分位，配合 `split-decimal` 实现整数与小数同基线大小字排布。

```xml
<m-text
  mode="price"
  text="1234567.89"
/>
<m-text
  mode="price"
  text="1234567.89"
  split-decimal="{{true}}"
  size="48rpx"
  bold="{{true}}"
/>
```

### 手机号与姓名脱敏

设置 `mode="phone"` 或 `mode="name"` 并开启 `encrypt` 进行视觉脱敏，`call` 支持点击拨号。

```xml
<m-text
  mode="phone"
  text="13800138000"
  encrypt="{{true}}"
  call="{{true}}"
/>
<m-text
  mode="name"
  text="张小明"
  encrypt="{{true}}"
/>
```

### 多行省略与复制

通过 `lines` 控制最大显示行数，通过 `copyable` 开启点击复制。

```xml
<m-text
  lines="{{2}}"
  text="这是一段较长的说明文本，超出两行后将自动截断并展示省略号。"
/>
<m-text
  text="点击复制这段订单号：MH20261221"
  copyable="{{true}}"
/>
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| text | 任意类型 | `""` | 文本/数值，空展示默认插槽 |
| type | String | `"default"` | default / primary / secondary / muted / success / warning / danger |
| mode | String | `"text"` | text / price / phone / name / date |
| size | 任意类型 | `""` | 取值与行为见使用说明 |
| color | String | `""` | 取值与行为见使用说明 |
| bold | Boolean | `false` | 取值与行为见使用说明 |
| align | String | `"left"` | left / center / right |
| lines | Number | `0` | 正整数启用多行省略，图标保留同行居中 |
| decoration | String | `"none"` | none / underline / line-through |
| tabular-nums | Boolean | `false` | 等宽数字，price 默认开启 |
| encrypt | Boolean | `false` | phone / name 视觉脱敏，不改变原始 text |
| format | String | `"YYYY-MM-DD"` | 日期 token：YYYY / MM / DD / HH / mm / ss，可重复 |
| currency | String | `"¥"` | 取值与行为见使用说明 |
| decimals | Number | `2` | 取值与行为见使用说明 |
| split-decimal | Boolean | `false` | 取值与行为见使用说明 |
| call | Boolean | `false` | phone 模式点击拨打原始完整号码，优先于复制 |
| copyable | Boolean | `false` | 取值与行为见使用说明 |
| copy-text | String | `""` | 取值与行为见使用说明 |
| selectable | Boolean | `false` | 原生长按选中 |
| prefix-icon | String | `""` | 取值与行为见使用说明 |
| suffix-icon | String | `""` | 取值与行为见使用说明 |
| icon-size | 任意类型 | `"28rpx"` | 取值与行为见使用说明 |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| size / color / bold | 任意类型 / String / Boolean | 空 / 空 / false | 字号（数字按 rpx）、自定义颜色、加粗 |
| currency / decimals / split-decimal | String / Number / Boolean | ¥ / 2 / false | 币符、小数位（0–20）、整数/小数大小字同基线 |
| copyable / copy-text | Boolean / String | false / 空 | 点击复制，默认复制格式化后的展示文本；非空 copy-text 覆写 |
| prefix-icon / suffix-icon / icon-size | String / 任意类型 | 空 / 空 / 28rpx | 前后图标，copyable 没有后图标时显示 copy |
金额基于 JavaScript Number 与 toFixed，适用于数值展示，不提供高精度金额计算；非法及非有限值按原文显示。日期支持本地 YYYY-MM-DD 或 YYYY/MM/DD（可含时间）、ISO 时区字符串及数字时间戳；10 位量级按秒，其余数值按毫秒，0 有效。带时区输入按设备本地时区显示，本地非法日期不自动滚到下一月，而是保留原文。

姓名按 Unicode 码点脱敏，二字保留首字，多字保留首尾。手机号至少七位时隐藏中间部分；短号保持原文。脱敏为展示处理，不是加密。

click 返回 `{ text: displayText }`；copy 在微信剪贴板成功后返回 `{ text: content }`。拨号及复制由用户点击触发；失败不派发 copy。卸载后忽略异步剪贴板成功回调。默认插槽不做自动文本提取，需复制插槽内容时显式传 copy-text。

m-class、m-class-icon、custom-style 及 --m-text-font-size / --m-text-line-height / --m-text-color 可定制。H5 演示拨号为模拟，复制使用浏览器剪贴板。

### 组件行为说明

七档语义色、图标、格式化文本、多行省略与复制交互。
