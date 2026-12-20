# Tag 标签

仅使用 `color × variant` 正交 API。颜色与形态可独立组合。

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
<m-tag color="primary">主题</m-tag>
<m-tag color="success" variant="solid" shape="round">实心</m-tag>
<m-tag color="danger" variant="outlined" closable="{{true}}" bind:close="onClose">可关闭</m-tag>
```

## 属性（Props）

| 属性         | 类型      | 默认值       | 说明                                                                                                   |
| ------------ | --------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| color        | `String`  | `'default'`  | default / primary / success / warning / danger / blue / cyan / green / orange / red / purple / magenta |
| variant      | `String`  | `'outlined'` | outlined / filled / solid                                                                              |
| size         | `String`  | `'medium'`   | 尺寸：`small` / `medium` / `large`                                                                     |
| shape        | `String`  | `'square'`   | 形状：`square` / `round`                                                                               |
| closable     | `Boolean` | `false`      | 是否可关闭                                                                                             |
| custom-style | `String`  | `''`         | 根节点内联样式                                                                                         |

## 事件（Events）

| 事件名     | 参数 | 说明               |
| ---------- | ---- | ------------------ |
| bind:click | `-`  | 点击标签时触发     |
| bind:close | `-`  | 点击关闭按钮时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名              | 说明     |
| :---------------- | :------- |
| `m-class`         | 根节点   |
| `m-class-content` | 主体内容 |
| `m-class-icon`    | 图标区域 |

## CSS Variables

| 变量名              | 默认值  | 说明       |
| ------------------- | ------- | ---------- |
| `--m-tag-height`    | `44rpx` | 标签高度   |
| `--m-tag-padding-x` | `16rpx` | 水平内边距 |
| `--m-tag-radius`    | `10rpx` | 圆角       |

## 图标与尺寸

icon 可传入内置图标名，默认空字符串。文本由独立容器承载，三种形态统一保留 2rpx 边框占位。

默认高度为 46rpx，small 为 38rpx，large 为 54rpx，文本行高为 1。可用 --m-tag-height、--m-tag-padding-x、--m-tag-font-size 覆盖尺寸。
