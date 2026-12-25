# Tag 标签

用于标记属性、状态与分类，支持多语义色、浅底/实心/描边形态及可关闭交互。

## 引入

```json
{
  "usingComponents": {
    "m-tag": "maple-weapp/tag/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 语义色与形态

通过 `color` 设置语义色，`variant` 切换 `filled`（浅底）、`solid`（实心）、`outlined`（描边）。

```xml
<m-tag
  color="primary"
  variant="filled"
>
  浅底标签
</m-tag>
<m-tag
  color="primary"
  variant="solid"
>
  实心标签
</m-tag>
<m-tag
  color="primary"
  variant="outlined"
>
  描边标签
</m-tag>
<m-tag
  color="success"
  variant="filled"
>
  成功
</m-tag>
<m-tag
  color="warning"
  variant="filled"
>
  警告
</m-tag>
<m-tag
  color="danger"
  variant="filled"
>
  危险
</m-tag>
```

### 可关闭标签

设置 `closable` 显示关闭图标，点击触发 `bind:close`。

```xml
<m-tag
  wx:if="{{shown[0]}}"
  color="primary"
  variant="filled"
  closable="{{true}}"
  data-index="0"
  bind:close="onClose"
>
  可关闭标签 1
</m-tag>
<m-tag
  wx:if="{{shown[1]}}"
  color="primary"
  variant="filled"
  closable="{{true}}"
  data-index="1"
  bind:close="onClose"
>
  可关闭标签 2
</m-tag>
<m-button
  variant="text"
  color="primary"
  size="small"
  bind:click="onReset"
>
  重置
</m-button>
```

```ts
Page({
  data: { shown: [true, true] },
  onClose(e: WechatMiniprogram.CustomEvent) {
    const index = Number(e.currentTarget.dataset.index);
    this.setData({ ['shown[' + index + ']']: false });
  },
  onReset() {
    this.setData({ shown: [true, true] });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型      | 默认值       | 说明                                                                                                   |
| ------------ | --------- | ------------ | ------------------------------------------------------------------------------------------------------ |
| color        | `String`  | `'default'`  | default / primary / success / warning / danger / blue / cyan / green / orange / red / purple / magenta |
| variant      | `String`  | `'outlined'` | outlined / filled / solid                                                                              |
| size         | `String`  | `'medium'`   | 尺寸：`small` / `medium` / `large`                                                                     |
| shape        | `String`  | `'square'`   | 形状：`square` / `round`                                                                               |
| closable     | `Boolean` | `false`      | 是否可关闭                                                                                             |
| custom-style | `String`  | `''`         | 根节点内联样式                                                                                         |

### 事件（Events）

| 事件名     | 参数 | 说明               |
| ---------- | ---- | ------------------ |
| bind:click | `-`  | 点击标签时触发     |
| bind:close | `-`  | 点击关闭按钮时触发 |

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名              | 说明     |
| :---------------- | :------- |
| `m-class`         | 根节点   |
| `m-class-content` | 主体内容 |
| `m-class-icon`    | 图标区域 |

### CSS Variables

| 变量名              | 默认值  | 说明       |
| ------------------- | ------- | ---------- |
| `--m-tag-height`    | `44rpx` | 标签高度   |
| `--m-tag-padding-x` | `16rpx` | 水平内边距 |
| `--m-tag-radius`    | `10rpx` | 圆角       |

### 图标与尺寸

icon 可传入内置图标名，默认空字符串。文本由独立容器承载，三种形态统一保留 2rpx 边框占位。

默认高度为 46rpx，small 为 38rpx，large 为 54rpx，文本行高为 1。可用 --m-tag-height、--m-tag-padding-x、--m-tag-font-size 覆盖尺寸。

### 组件行为说明

仅使用 `color × variant` 正交 API。颜色与形态可独立组合。
