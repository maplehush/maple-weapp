# Textarea 多行文本

## 阶段 B · 新增四种形态与校验态

新增 `variant="outlined | filled | borderless | underlined"`（默认 `outlined`）、`status="error | warning"`（默认空）。聚焦显示柔和光晕，下划线和无边框形态不显示外光晕；校验态保留对应色。旧 `bordered="{{false}}"` 显式映射为无边框，`bordered="{{true}}"` 使用当前 variant。受控值、计数、自动高度、事件保持兼容。

```xml
<m-textarea variant="filled" status="warning" placeholder="请核对内容" />
```


外部样式类见 External Classes 表。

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
| variant | `String` | `'outlined'` | outlined / filled / borderless / underlined |
| status | `String` | `''` | 空字符串 / error / warning |
| bordered | `Boolean \| null` | `null` | 旧属性：显式 false 为无边框；未传时使用 variant |
| value         | `String \| null` | `null`         | 受控值 / 非受控默认值  |
| default-value | `String`         | `''`           | 受控值 / 非受控默认值  |
| label         | `String`         | `''`           | 顶部标题               |
| placeholder   | `String`         | `'请输入内容'` | 占位提示文案           |
| maxlength     | `Number`         | `200`          | 最大输入长度           |
| show-count    | `Boolean`        | `true`         | 是否展示右下角字数统计 |
| auto-height   | `Boolean`        | `false`        | 是否随内容自动撑高     |
| disabled      | `Boolean`        | `false`        | 是否禁用               |
| custom-style  | `String`         | `''`           | 根节点内联样式         |

## 事件（Events）

| 事件名            | 参数                | 说明              |
| ----------------- | ------------------- | ----------------- |
| bind:change       | `{ value, cursor }` | 内容变化时触发    |
| bind:focus / blur | `detail`            | 聚焦 / 失焦时触发 |

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |
| `m-class-icon` | 预留类；当前无内置图标 |

## CSS Variables

| 变量名                    | 默认值   | 说明         |
| ------------------------- | -------- | ------------ |
| `--m-textarea-min-height` | `160rpx` | 最小输入高度 |
