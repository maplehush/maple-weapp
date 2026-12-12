# Image 图片

增强版图片组件，内置主题色三光斑弥散流光占位、渐显淡入与裂图兜底。

## 引入

```json
{
  "usingComponents": {
    "m-image": "maple-weapp/image/index"
  }
}
```

## 使用

```xml
<m-image src="{{url}}" radius="20rpx" placeholder="mesh" mode="aspectFill" />
```

## 属性（Props）

| 属性         | 类型               | 默认值         | 说明                             |
| ------------ | ------------------ | -------------- | -------------------------------- |
| src          | `String`           | `''`           | 图片资源地址                     |
| mode         | `String`           | `'aspectFill'` | 裁剪与缩放模式，同原生 `<image>` |
| lazy-load    | `Boolean`          | `true`         | 是否开启懒加载                   |
| radius       | `String \| Number` | `''`           | 图片圆角                         |
| placeholder  | `String`           | `'mesh'`       | 加载占位：`mesh`（流光）/ `none` |
| custom-style | `String`           | `''`           | 根节点内联样式                   |

## 事件（Events）

| 事件名     | 参数     | 说明               |
| ---------- | -------- | ------------------ |
| bind:load  | `detail` | 图片加载完成时触发 |
| bind:error | `detail` | 图片加载失败时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

| 变量名         | 默认值                                 | 说明 |
| -------------- | -------------------------------------- | ---- |
| `--m-image-bg` | `var(--m-bg-color-secondarycontainer)` | 底色 |
