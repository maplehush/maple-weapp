# Empty 空状态

提供空列表、无搜索结果、网络异常与加载失败四套语义预设，并支持紧凑卡片布局。

## 引入

```json
{ "usingComponents": { "m-empty": "maple-weapp/empty/index" } }
```

## 使用

```xml
<m-empty preset="network" action-text="重新加载" bind:action="onRetry" />
<m-empty compact="{{true}}" preset="search" title="暂无匹配组件" description="试试输入 button、form 或 toast" />
```

## Props

| 属性         | 类型          | 默认值   | 说明                               |
| ------------ | ------------- | -------- | ---------------------------------- |
| preset       | String        | default  | default / search / network / error |
| compact      | Boolean       | false    | 紧凑虚线框卡片                     |
| icon         | String / null | null     | null 使用预设，空字符串隐藏图标    |
| title        | String / null | null     | null 使用预设，空字符串隐藏标题    |
| description  | String / null | null     | null 使用预设，空字符串隐藏描述    |
| action-text  | String        | 空字符串 | 显示操作按钮                       |
| custom-style | String        | 空字符串 | 根节点样式                         |

| preset  | 图标         | 标题           | 描述                         |
| ------- | ------------ | -------------- | ---------------------------- |
| default | image        | 暂无数据       | 当前列表还没有任何内容       |
| search  | search       | 未找到相关结果 | 换个关键词再试试吧           |
| network | wifi-off     | 网络连接异常   | 请检查网络设置后重新加载     |
| error   | circle-alert | 加载失败       | 服务开了一点小差，请稍后重试 |

## Events

action 在内置操作按钮被点击时派发。

## Slots 与 External Classes

默认插槽可放置自定义按钮。m-class 为根节点，m-class-icon 为图标容器，m-class-content 为标题和描述。

## CSS Variables

--m-empty-padding 调整普通布局内边距，默认 72rpx 40rpx。compact 布局内边距为 40rpx 24rpx，背景和虚线使用全局语义变量。

## 自定义图片与底部扩展

image 默认为空，设置后优先于预设图标；image-size 默认 180rpx，支持字符串或数值（数值补 rpx）。默认插槽可组合按钮和底部描述。

```xml
<m-empty image="{{imageUrl}}" image-size="180rpx" title="暂无收藏内容"><m-button>去探索内容</m-button><text>或查看帮助文档</text></m-empty>
```


自定义插画示例改用内嵌 Base64 SVG，不发起网络请求；保留原有预设与按钮交互。


视觉收敛为图标/图片、标题、描述、操作四段；操作区上间距 40rpx。compact 保留紧凑内边距，去除装饰底色与虚线边框。支持 image / action 具名插槽，原有默认底部插槽与 preset、imageSize、显式空文案仍兼容。

默认图片/图标直接渲染，不依赖 slot 内部回退内容。自定义 image 具名插槽请开启 use-image-slot；Result 自定义 icon 具名插槽请开启 use-icon-slot。图标提供显式颜色兜底，iOS 展台自定义插画使用本地 PNG。
