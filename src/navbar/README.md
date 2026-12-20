# Navbar 导航栏

自动适配状态栏及微信胶囊。支持居中标题、左对齐副标题，以及可用宽度内铺满的自定义标题插槽。

## 引入

```json
{ "usingComponents": { "m-navbar": "maple-weapp/navbar/index" } }
```

## 使用

```xml
<m-navbar title="组件详情" show-back="{{true}}" left-text="返回" />
<m-navbar fixed="{{false}}" safe-area-inset-top="{{false}}" title="品牌顶栏" background="var(--m-primary-color)" title-color="#ffffff" />
<m-navbar title="" fixed="{{false}}" safe-area-inset-top="{{false}}">
  <m-search slot="title" placeholder="搜索组件、图标或 Token" />
</m-navbar>
```

使用搜索槽时需额外注册 m-search。title 为空时标题插槽占据左右操作区之间的可用宽度。

## Props

| 属性                | 类型    | 默认值   | 说明                                         |
| ------------------- | ------- | -------- | -------------------------------------------- |
| title               | String  | 空字符串 | 主标题                                       |
| subtitle            | String  | 空字符串 | 副标题                                       |
| title-align         | String  | center   | center / left                                |
| variant             | String  | glass    | glass / solid / overlay                      |
| show-back           | Boolean | false    | 返回箭头                                     |
| left-text           | String  | 空字符串 | 可选返回文案，点击派发 back 并尝试返回上一页 |
| safe-area-inset-top | Boolean | true     | 自动预留顶部状态栏高度                       |
| background          | String  | 空字符串 | 自定义背景，支持渐变                         |
| title-color         | String  | 空字符串 | 自定义标题、返回图标和副标题色               |
| fixed               | Boolean | true     | 固定定位                                     |
| placeholder         | Boolean | true     | 固定定位时生成等高占位                       |
| glass               | Boolean | true     | 启用毛玻璃                                   |
| bordered            | Boolean | true     | 显示底部分隔线                               |
| z-index             | Number  | 50       | 层级                                         |
| custom-style        | String  | 空字符串 | 外层样式                                     |

## Events

| 事件          | detail     | 说明                                  |
| ------------- | ---------- | ------------------------------------- |
| back          | {}         | 返回区域点击                          |
| height-change | { height } | 实际总高度，包含 bottom 插槽，单位 px |

## Slots

left、title、right、bottom。

## External Classes

m-class 为外层，m-class-header 为标题区域，m-class-icon 为返回图标。

## CSS Variables

--m-navbar-bg、--m-navbar-glass-bg、--m-navbar-color、--m-navbar-subtitle-color、--m-navbar-title-size、--m-navbar-border-color 可分别定制背景、玻璃背景、文字、副标题、字号及分隔线。

## 原生胶囊归属与演示环境

微信右上角胶囊由微信客户端原生渲染，**不是 m-navbar 自带的控件**。展台与 H5 文档中的状态栏和胶囊是不可交互的模拟环境，仅用于展示安全区与胶囊避让；生产页面无需再绘制胶囊。

顶栏内部区域使用 16rpx 间距；居中标题结合两侧操作区域的实际宽度计算安全空间，过长标题省略，避免与右侧操作重叠。内嵌示例使用 fixed=false、safe-area-inset-top=false。

## 左侧双键胶囊

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| left-capsule | false | 开启「返回 / 首页」双键；开启后显示首页键 |
| show-home | false | 普通模式单独显示首页按钮 |
| home-url | /pages/index/index | 首页路径；设为空仅派发 home 事件 |
| capsule-theme | light | light / dark，深色背景设置 dark；overlay 自动反白 |

```xml
<m-navbar left-capsule="{{true}}" title="组件详情" bind:home="onHome" />
<m-navbar left-capsule="{{true}}" capsule-theme="dark" background="var(--m-primary-color)" title-color="#fff" title="深色双胶囊" />
```

胶囊高度取微信原生菜单按钮实测值，不可用时回退 32px。home 事件 detail 为 `{ url }`，随后优先 switchTab，失败时 reLaunch。返回保留原有 back 事件及 navigateBack 行为。模拟框中的右胶囊仍属于演示环境。


展台每条独立导航示例均由 demo-nav-frame 包裹，叠加仿真微信胶囊，fixed=false、placeholder=false。该胶囊仅为演示，组件依然自动避让微信客户端真实胶囊；演示胶囊不拦截触摸。


本轮仅精修展台：胶囊 174×64rpx，右侧 16rpx、底部 12rpx；预览 Navbar 显式设 zIndex=0，避免默认层级盖住模拟胶囊。组件源码及真实客户端避让逻辑保持不变。


## 标题手势回顶

`back-top-trigger` 支持 `double`（默认，300ms 内双击）、`single`、`none`；`auto-back-top` 默认 true，触发时调用 `wx.pageScrollTo({ scrollTop: 0, duration: 280 })`；`haptics` 默认 true。`bind:back-top` 的 detail 为 `{ trigger: 'single' | 'double' }`，以 bubbles / composed 向上跨组件边界冒泡。时间戳不进入 data，左右操作区隔离点击，状态栏安全区不拦截。

```xml
<m-navbar title="双击标题回顶" />
<m-navbar title="单击回顶" back-top-trigger="single" />
<m-navbar title="交给外部列表" auto-back-top="{{false}}" bind:back-top="onListBackTop" />
```

在自定义标题内放置搜索框等交互控件时，可使用 `back-top-trigger="none"` 关闭标题手势。
