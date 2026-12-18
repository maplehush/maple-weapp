# Badge 徽标

## 阶段 C 升级

角标增加容器色抗干扰环，数字启用 tabular-nums。`color` 继续支持任意 CSS 色值，包括 `var(--m-danger-color)`、`var(--m-primary-color)`、`var(--m-success-color)`。新增 `m-class-content` 作用于角标。计数封顶、零值和偏移行为保持兼容。

挂载在图标、头像或按钮右上角的小红点或数字角标，支持 99+ 封顶与偏移量微调。

## 引入

```json
{
  "usingComponents": {
    "m-badge": "maple-weapp/badge/index",
    "m-avatar": "maple-weapp/avatar/index"
  }
}
```

## 使用

```xml
<m-badge count="{{128}}" max-count="{{99}}">
  <m-avatar alt="枫" />
</m-badge>
```

## 属性（Props）

| 属性         | 类型               | 默认值  | 说明                          |
| ------------ | ------------------ | ------- | ----------------------------- |
| standalone   | `Boolean`          | `false` | —                             |
| count        | `String \| Number` | `''`    | 展示的数字或短文案            |
| dot          | `Boolean`          | `false` | 是否仅展示小红点              |
| max-count    | `Number`           | `99`    | 数字封顶值                    |
| show-zero    | `Boolean`          | `false` | 数值为 0 时是否展示           |
| color        | `String`           | `''`    | 自定义背景色                  |
| offset       | `Number[]`         | `[]`    | 位置偏移 `[x, y]`（单位 rpx） |
| custom-style | `String`           | `''`    | 根节点内联样式                |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |

## CSS Variables

| 变量名         | 默认值                 | 说明       |
| -------------- | ---------------------- | ---------- |
| `--m-badge-bg` | `var(--m-danger-color)` | 徽标背景色 |
