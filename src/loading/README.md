# Loading 加载指示器

纯 CSS 零图片加载动画，提供环形（circular）与极光（aurora）两种风格及水平/垂直排布。

## 引入

```json
{
  "usingComponents": {
    "m-loading": "maple-weapp/loading/index"
  }
}
```

## 使用

```xml
<m-loading theme="aurora" layout="vertical" text="加载中..." />
```

## 属性（Props）

| 属性         | 类型               | 默认值         | 说明                            |
| ------------ | ------------------ | -------------- | ------------------------------- |
| text         | `String`           | `''`           | 加载提示文案                    |
| theme        | `String`           | `'circular'`   | 风格：`circular` / `aurora`     |
| layout       | `String`           | `'horizontal'` | 排布：`horizontal` / `vertical` |
| size         | `String \| Number` | `'40rpx'`      | 动画尺寸                        |
| color        | `String`           | `''`           | 自定义颜色                      |
| custom-style | `String`           | `''`           | 根节点内联样式                  |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名              | 默认值                   | 说明       |
| ------------------- | ------------------------ | ---------- |
| `--m-loading-color` | `var(--m-primary-color)` | 指示器颜色 |
