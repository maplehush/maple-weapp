# Textarea 多行文本

多行文本输入域，支持受控/非受控、字数统计、自适应高度与边框/通栏双模式。

## 引入

```json
{
  "usingComponents": {
    "m-textarea": "maple-weapp/textarea/index"
  }
}
```

## 使用

```xml
<m-textarea label="反馈" value="{{text}}" maxlength="{{200}}" bordered="{{true}}" bind:change="onChange" />
```

## 属性（Props）

| 属性          | 类型             | 默认值         | 说明                   |
| ------------- | ---------------- | -------------- | ---------------------- |
| value         | `String \| null` | `null`         | 受控值 / 非受控默认值  |
| default-value | `String`         | `''`           | 受控值 / 非受控默认值  |
| label         | `String`         | `''`           | 顶部标题               |
| placeholder   | `String`         | `'请输入内容'` | 占位提示文案           |
| maxlength     | `Number`         | `200`          | 最大输入长度           |
| show-count    | `Boolean`        | `true`         | 是否展示右下角字数统计 |
| auto-height   | `Boolean`        | `false`        | 是否随内容自动撑高     |
| disabled      | `Boolean`        | `false`        | 是否禁用               |
| bordered      | `Boolean`        | `false`        | 是否启用圆角边框模式   |
| custom-style  | `String`         | `''`           | 根节点内联样式         |

## 事件（Events）

| 事件名            | 参数                | 说明              |
| ----------------- | ------------------- | ----------------- |
| bind:change       | `{ value, cursor }` | 内容变化时触发    |
| bind:focus / blur | `detail`            | 聚焦 / 失焦时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

| 变量名                    | 默认值   | 说明         |
| ------------------------- | -------- | ------------ |
| `--m-textarea-min-height` | `160rpx` | 最小输入高度 |
