# Skeleton 骨架屏

## 阶段 C 升级

骨架条使用透明双阶扫光，与 Image 的流光周期一致。保留 loading、animated、行数、尺寸与 --m-skeleton-bg；关闭 animated 时显示静态占位。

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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名            | 默认值                                 | 说明       |
| ----------------- | -------------------------------------- | ---------- |
| `--m-skeleton-bg` | `var(--m-bg-subtle)` | 骨架条底色 |
