# Skeleton 骨架屏

内容加载前的脉冲占位骨架，提升首屏等待体感。

## 引入

```json
{
  "usingComponents": {
    "m-skeleton": "maple-weapp/skeleton/index"
  }
}
```

## 使用

```xml
<m-skeleton rows="{{3}}" />
```

## 属性（Props）

| 属性         | 类型      | 默认值 | 说明           |
| ------------ | --------- | ------ | -------------- |
| loading      | `Boolean` | `true` | —              |
| rows         | `Number`  | `3`    | 占位行数       |
| animated     | `Boolean` | `true` | —              |
| custom-style | `String`  | `''`   | 根节点内联样式 |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

| 变量名            | 默认值                                 | 说明       |
| ----------------- | -------------------------------------- | ---------- |
| `--m-skeleton-bg` | `var(--m-bg-color-secondarycontainer)` | 骨架条底色 |
