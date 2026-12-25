# Skeleton 骨架屏

在首屏数据加载完成前展示页面轮廓占位，减少白屏等待感。

## 引入

```json
{
  "usingComponents": {
    "m-skeleton": "maple-weapp/skeleton/index",
    "m-switch": "maple-weapp/switch/index"
  }
}
```

## 代码演示

### 基础占位与切换真实内容

通过 `loading` 控制展示骨架屏或默认插槽中的真实内容。

```xml
<m-switch
  value="{{loading}}"
  bind:change="onLoadingChange"
/>
<m-skeleton
  loading="{{loading}}"
  avatar="{{true}}"
  rows="{{3}}"
  animated="{{true}}"
>
  <view class="real-card">数据加载完成后的真实内容</view>
</m-skeleton>
```

```ts
Page({
  data: { loading: true },
  onLoadingChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ loading: e.detail.value });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型    | 默认值   | 说明                             |
| ------------ | ------- | -------- | -------------------------------- |
| loading      | Boolean | true     | 显示骨架或内容插槽               |
| preset       | String  | text     | text / avatar-text / card / grid |
| animation    | String  | shimmer  | shimmer / pulse / none           |
| animated     | Boolean | true     | false 时强制静态，兼容原有调用方 |
| rows         | Number  | 3        | 文本预设行数，取整并限制在 0–20  |
| avatar       | Boolean | false    | 为文本预设添加头像               |
| avatar-shape | String  | circle   | circle / square                  |
| title        | Boolean | true     | 显示标题占位                     |
| image        | Boolean | false    | 为文本预设添加封面占位           |
| custom-style | String  | 空字符串 | 根节点样式                       |

### 事件（Events）

无自定义事件。

### Slots 与 External Classes

默认插槽为加载完成的内容，m-class 为骨架根节点。

### CSS Variables

--m-skeleton-bg、--m-skeleton-radius、--m-skeleton-row-height 分别定制骨架底色、圆角和文本行高。系统减少动效偏好会关闭骨架动画。

### 组件行为说明

支持文本、头像图文、封面卡片与双列网格预设。loading 为 false 时展示默认插槽内容。
