# Tag 标签

用于展示分类、状态、属性等轻量标记信息，支持浅底、实心、描边与可关闭。

## 引入

```json
{
  "usingComponents": {
    "m-tag": "maple-weapp/tag/index"
  }
}
```

## 使用

```xml
<m-tag theme="primary">主题</m-tag>
<m-tag theme="success" variant="dark" shape="round">实心</m-tag>
<m-tag theme="danger" variant="outline" closable="{{true}}" bind:close="onClose">可关闭</m-tag>
```

## 属性（Props）

| 属性         | 类型      | 默认值      | 说明                                                           |
| ------------ | --------- | ----------- | -------------------------------------------------------------- |
| theme        | `String`  | `'default'` | 主题：`default` / `primary` / `success` / `warning` / `danger` |
| variant      | `String`  | `'light'`   | 变体：`light` / `dark` / `outline`                             |
| size         | `String`  | `'medium'`  | 尺寸：`small` / `medium` / `large`                             |
| shape        | `String`  | `'square'`  | 形状：`square` / `round`                                       |
| closable     | `Boolean` | `false`     | 是否可关闭                                                     |
| custom-style | `String`  | `''`        | 根节点内联样式                                                 |

## 事件（Events）

| 事件名     | 参数 | 说明               |
| ---------- | ---- | ------------------ |
| bind:click | `-`  | 点击标签时触发     |
| bind:close | `-`  | 点击关闭按钮时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

| 变量名              | 默认值  | 说明       |
| ------------------- | ------- | ---------- |
| `--m-tag-height`    | `44rpx` | 标签高度   |
| `--m-tag-padding-x` | `16rpx` | 水平内边距 |
| `--m-tag-radius`    | `10rpx` | 圆角       |
