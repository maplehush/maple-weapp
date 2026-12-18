# Divider 分割线

用于分隔内容区块的极细分割线，支持虚线与左/中/右文案对齐。

## 引入

```json
{
  "usingComponents": {
    "m-divider": "maple-weapp/divider/index"
  }
}
```

## 使用

```xml
<m-divider content="已经到底了" dashed="{{true}}" />
```

## 属性（Props）

| 属性         | 类型      | 默认值     | 说明                                  |
| ------------ | --------- | ---------- | ------------------------------------- |
| content      | `String`  | `''`       | 分割线文案                            |
| align        | `String`  | `'center'` | 文案对齐：`left` / `center` / `right` |
| dashed       | `Boolean` | `false`    | 是否为虚线                            |
| custom-style | `String`  | `''`       | 根节点内联样式                        |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名                   | 默认值                          | 说明     |
| ------------------------ | ------------------------------- | -------- |
| `--m-divider-line-color` | `var(--m-border-level-2-color)` | 线条颜色 |
