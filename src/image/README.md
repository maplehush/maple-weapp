# Image 图片

## 阶段 C 升级

加载占位使用透明双阶流光，与 Skeleton 保持 1.6 秒周期；失败占位使用一级透明填充和占位图标。保留 mesh 占位属性、圆角、懒加载和 load/error 事件。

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
| lazy-load    | `Boolean`          | `false`         | 是否开启懒加载                   |
| show-menu-by-longpress | Boolean | false | 透传原生长按识别、转发、保存菜单 |
| webp | Boolean | false | 开启原生 WebP 解码 |
| fade-show | Boolean | true | 开启原生渐显动画 |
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

外部样式类见 External Classes 表。

## External Classes

| 类名      | 说明   |
| :-------- | :----- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名         | 默认值               | 说明 |
| -------------- | -------------------- | ---- |
| `--m-image-bg` | `var(--m-bg-subtle)` | 底色 |

## 原生大图预览

```xml
<m-image src="{{url}}" width="100%" height="220rpx" preview="{{true}}" preview-urls="{{urls}}" />
```

| 属性         | 类型            | 默认值   | 说明                                       |
| ------------ | --------------- | -------- | ------------------------------------------ |
| preview      | Boolean         | false    | 加载成功后，点击打开原生大图预览           |
| preview-urls | String[]        | []       | 画廊列表；为空时预览当前图片               |
| width        | String / Number | 空字符串 | 自定义宽度，数值补 rpx；未传入则填满父容器 |
| height       | String / Number | 空字符串 | 自定义高度，数值补 rpx；未传入则填满父容器 |
| show-loading | Boolean         | true     | 显示加载占位，仍受 placeholder 控制        |
| show-error   | Boolean         | true     | 显示加载失败兜底                           |

点击派发 click，detail 为 { src }。加载中或加载失败时不会打开预览。当前 src 不在传入列表时，会被补到预览列表首位。

## 原生能力示例

```xml
<m-image src="{{url}}" show-menu-by-longpress="{{true}}" webp="{{true}}" fade-show="{{true}}" lazy-load="{{false}}" />
```

`mode` 原样透传，支持原生全部裁剪与缩放模式。长按菜单由微信客户端控制，需在真机中验证。
