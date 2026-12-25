# Image 图片

增强型图片组件，内置弥散流光加载占位、圆角裁切、失败兜底与懒加载能力。

## 引入

```json
{
  "usingComponents": {
    "m-image": "maple-weapp/image/index"
  }
}
```

图片示例引用项目演示资源，业务接入时可替换为自己的图片地址。

## 代码演示

### 裁剪模式与圆角

通过 `mode` 设置裁剪方式，通过 `radius` 设置圆角。

```xml
<m-image
  src="/assets/demo/scene-1.jpg"
  width="180rpx"
  height="180rpx"
  radius="16rpx"
  mode="aspectFill"
/>
<m-image
  src="/assets/demo/scene-1.jpg"
  width="180rpx"
  height="180rpx"
  radius="999rpx"
  mode="aspectFill"
/>
<m-image
  src="/assets/demo/missing.jpg"
  width="180rpx"
  height="180rpx"
  radius="16rpx"
/>
```

## API

### 属性（Props）

| 属性         | 类型               | 默认值         | 说明                             |
| ------------ | ------------------ | -------------- | -------------------------------- |
| src          | `String`           | `''`           | 图片资源地址                     |
| mode         | `String`           | `'aspectFill'` | 裁剪与缩放模式，同原生 `<image>` |
| lazy-load    | `Boolean`          | `false`         | 是否开启懒加载                   |
| show-menu-by-longpress | Boolean | false | 透传原生长按识别、转发、保存菜单 |
| webp | Boolean | false | 开启原生 WebP 解码 |
| fade-show | Boolean | true | 开启原生渐显动画 |
| radius       | `String \| Number` | `''`           | 图片圆角                         |
| placeholder  | `String`           | `'mesh'`       | 加载占位：`mesh`（流光）/ `none` |
| custom-style | `String`           | `''`           | 根节点内联样式                   |

### 事件（Events）

| 事件名     | 参数     | 说明               |
| ---------- | -------- | ------------------ |
| bind:load  | `detail` | 图片加载完成时触发 |
| bind:error | `detail` | 图片加载失败时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名      | 说明   |
| :-------- | :----- |
| `m-class` | 根节点 |

### CSS Variables

| 变量名         | 默认值               | 说明 |
| -------------- | -------------------- | ---- |
| `--m-image-bg` | `var(--m-bg-subtle)` | 底色 |


### 使用说明

增强版图片组件，内置主题色三光斑弥散流光占位、渐显淡入与裂图兜底。

### 组件行为说明

加载占位使用透明双阶流光，与 Skeleton 保持 1.6 秒周期；失败占位使用一级透明填充和占位图标。保留 mesh 占位属性、圆角、懒加载和 load/error 事件。
