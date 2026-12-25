# Navbar 导航栏

自定义顶部导航栏，自动计算状态栏与微信胶囊安全区，支持返回按钮、标题对齐、副标题与右侧操作插槽。

## 引入

```json
{
  "usingComponents": {
    "m-navbar": "maple-weapp/navbar/index",
    "m-icon": "maple-weapp/icon/index"
  }
}
```

## 代码演示

### 基础用法

展示居中标题与左侧返回箭头。

```xml
<m-navbar
  fixed="{{false}}"
  safe-area-inset-top="{{false}}"
  title="页面标题"
  show-back="{{true}}"
  bind:back="onBack"
/>
```

### 左对齐与副标题

通过 `title-align="left"` 与 `subtitle` 展示大标题风格导航栏。

```xml
<m-navbar
  fixed="{{false}}"
  safe-area-inset-top="{{false}}"
  title="组件展台"
  subtitle="maple-weapp v2.1.0"
  title-align="left"
  bordered="{{false}}"
/>
```

### 自定义右侧插槽

通过 `slot="right"` 放置搜索或操作按钮，组件会自动避让右上角胶囊。

```xml
<m-navbar
  fixed="{{false}}"
  safe-area-inset-top="{{false}}"
  title="搜索"
  show-back="{{true}}"
>
  <view slot="right">
    <m-icon
      name="search"
      size="36rpx"
    />
    <m-icon
      name="ellipsis"
      size="36rpx"
    />
  </view>
</m-navbar>
```

此页平铺演示使用 `fixed=false`、`safe-area-inset-top=false`，避免重复状态栏；接入页面顶栏时可恢复默认安全区配置。

## API

### 属性（Props）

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

### 事件（Events）

| 事件          | detail     | 说明                                  |
| ------------- | ---------- | ------------------------------------- |
| back          | {}         | 返回区域点击                          |
| height-change | { height } | 实际总高度，包含 bottom 插槽，单位 px |

### Slots

left、title、right、bottom。

### External Classes

m-class 为外层，m-class-header 为标题区域，m-class-icon 为返回图标。

### CSS Variables

--m-navbar-bg、--m-navbar-glass-bg、--m-navbar-color、--m-navbar-subtitle-color、--m-navbar-title-size、--m-navbar-border-color 可分别定制背景、玻璃背景、文字、副标题、字号及分隔线。

### 原生胶囊归属与演示环境

微信右上角胶囊由微信客户端原生渲染，**不是 m-navbar 自带的控件**。展台与 H5 文档中的状态栏和胶囊是不可交互的模拟环境，仅用于展示安全区与胶囊避让；生产页面无需再绘制胶囊。

顶栏内部区域使用 16rpx 间距；居中标题结合两侧操作区域的实际宽度计算安全空间，过长标题省略，避免与右侧操作重叠。内嵌示例使用 fixed=false、safe-area-inset-top=false。

### 组件行为说明

自动适配状态栏及微信胶囊。支持居中标题、左对齐副标题，以及可用宽度内铺满的自定义标题插槽。
