# BackTop 回到顶部

当页面向下滚动超过阈值后浮现的返回顶部按钮，支持圆形与带文案样式。

## 引入

```json
{
  "usingComponents": {
    "m-back-top": "maple-weapp/back-top/index"
  }
}
```

## 代码演示

### 基础用法

将页面 `onPageScroll` 监听到的 `scrollTop` 传入组件即可自动控制显隐。

```xml
<m-back-top
  scroll-top="{{scrollTop}}"
  visibility-height="{{200}}"
  text="顶部"
/>
```

```ts
Page({
  data: { scrollTop:0 },
  onPageScroll(e: WechatMiniprogram.Page.IPageScrollOption) { this.setData({scrollTop:e.scrollTop}); },
});
```

## API

### 属性（Props）

| 属性              | 类型           | 默认值     | 说明                                                                                       |
| ----------------- | -------------- | ---------- | ------------------------------------------------------------------------------------------ |
| visible           | Boolean / null | null       | 显式传入时优先控制显示                                                                     |
| scroll-top        | Number / null  | null       | 用于计算显示状态；未传入时默认显示                                                         |
| visibility-height | Number         | 240        | 浮现阈值，px                                                                               |
| shape             | String         | 空字符串   | primary / pill，默认根据兼容主题推导                                                         |
| theme             | String         | primary      | default / primary；保留 round / half-round                                                 |
| text              | String         | 空字符串   | 按钮文本                                                                                   |
| icon              | String         | arrow-up | 图标名称                                                                                   |
| transition        | String         | zoom       | zoom / fade-up / fade / slide-up / slide-right / dialog-bounce，亦支持 Transition 其余预设 |
| duration          | Number         | 300        | 过渡及整页回顶时长，ms                                                                     |
| fixed             | Boolean        | true       | true 为 fixed，false 为局部 absolute                                                       |
| auto-scroll       | Boolean        | true       | 整页模式自动回顶                                                                           |
| right             | String         | 32rpx      | 右侧距离                                                                                   |
| bottom            | String         | 140rpx     | 底部距离                                                                                   |
| z-index           | Number         | 90         | 定位层级                                                                                   |
| custom-style      | String         | 空字符串   | 按钮根节点样式                                                                             |

### 事件（Events）

| 事件   | 说明                                     |
| ------ | ---------------------------------------- |
| click  | 可见按钮被点击，局部模式可监听此事件回顶 |
| to-top | 点击后派发，兼容原有调用方               |

### External Classes

m-class 定制按钮，m-class-icon 定制图标。组件无插槽。

### 默认主题

theme 默认为 primary（品牌主色），可设 default / light 使用白卡。旧 round / half-round 兼容值继续支持。展台同时提供局部列表与整页滚动回顶。

### 组件行为说明

支持整页定位或局部容器定位，使用 Transition 控制浮现与退出。
