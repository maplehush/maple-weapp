# Segmented 分段控制器

带 GPU 弹簧滑块的分段切换器，支持 sm / md / lg 三档尺寸与 inline 紧凑自适应宽度。

## 引入

```json
{
  "usingComponents": {
    "m-segmented": "maple-weapp/segmented/index"
  }
}
```

## 使用

```xml
<m-segmented options="{{modes}}" value="{{mode}}" size="lg" bind:change="onChange" />
```

## 属性（Props）

| 属性          | 类型                | 默认值  | 说明                        |
| ------------- | ------------------- | ------- | --------------------------- |
| options       | `SegmentedOption[]` | `[]`    | 选项数组 `{ value, label }` |
| value         | `String \| null`    | `null`  | 受控选中值 / 默认值         |
| default-value | `String`            | `''`    | 受控选中值 / 默认值         |
| size          | `String`            | `'md'`  | 尺寸：`sm` / `md` / `lg`    |
| inline        | `Boolean`           | `false` | 是否按内容自适应紧凑宽度    |
| custom-style  | `String`            | `''`    | 根节点内联样式              |

## 事件（Events）

| 事件名      | 参数               | 说明           |
| ----------- | ------------------ | -------------- |
| bind:change | `{ value, index }` | 切换选项时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

| 变量名                    | 默认值                   | 说明           |
| ------------------------- | ------------------------ | -------------- |
| `--m-segmented-height`    | `60rpx`                  | 控件高度       |
| `--m-segmented-active-bg` | `var(--m-primary-color)` | 滑块激活背景色 |
