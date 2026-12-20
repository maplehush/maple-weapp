# Avatar 头像

## 阶段 C 升级

无图占位使用二级透明填充与次级文字色。新增 `stacked`（Boolean，默认 false），叠放时启用 3rpx 容器色边环；配合 custom-style 的负外边距实现头像组，保留原尺寸与加载失败兜底。

展示用户或对象头像，支持圆形/圆角矩形、三档尺寸与图片加载失败自动回退文字/图标。

## 引入

```json
{
  "usingComponents": {
    "m-avatar": "maple-weapp/avatar/index"
  }
}
```

## 使用

```xml
<m-avatar src="{{avatarUrl}}" alt="枫" size="large" shape="circle" />
```

## 属性（Props）

| 属性         | 类型               | 默认值       | 说明                                      |
| ------------ | ------------------ | ------------ | ----------------------------------------- |
| stacked      | `Boolean`          | `false`      | 是否启用叠放头像的容器色边环              |
| src          | `String`           | `''`         | 头像图片地址                              |
| alt          | `String`           | `''`         | 无图或裂图时展示的文字                    |
| icon         | `String`           | `'sparkles'` | 无图且无 alt 时的兜底图标                 |
| size         | `String \| Number` | `'medium'`   | `small` / `medium` / `large` 或自定义尺寸 |
| shape        | `String`           | `'circle'`   | 形状：`circle` / `round`                  |
| custom-style | `String`           | `''`         | 根节点内联样式                            |

## 事件（Events）

| 事件名     | 参数     | 说明               |
| ---------- | -------- | ------------------ |
| bind:click | `-`      | 点击头像时触发     |
| bind:error | `detail` | 图片加载失败时触发 |

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名      | 说明   |
| :-------- | :----- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名          | 默认值                         | 说明           |
| --------------- | ------------------------------ | -------------- |
| `--m-avatar-bg` | `var(--m-primary-color-light)` | 默认兜底背景色 |
