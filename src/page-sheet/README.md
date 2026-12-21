# PageSheet 原生层叠页抽屉

## 阶段 C 升级

新增 `overlay-blur`（Boolean，默认 false），通过原生 page-container 的 overlay-style 实现毛玻璃；保留原生返回拦截、下拉关闭和 after-leave。新增 `overlay-style`（String，默认空），用于直接覆盖原生遮罩样式。原生遮罩没有可绑定的 WXML 节点，因此 m-class-overlay 为预留类，请使用 overlay-style 定制。m-class-header / m-class-body / m-class-footer 对应标题、滚动正文、新增 footer 插槽。主体使用提亮浮层与微投影，拖拽条为 72rpx × 8rpx，使用边框色与浅灰兜底。

基于微信小程序原生 `<page-container>` 封装的高占比底部模态抽屉，天然支持跟手下滑关闭、安卓物理返回键拦截与压过自定义底栏。

> **渲染引擎与使用提示**
>
> - WebView 的原生 `page-container` 从基础库 `2.16.0` 起提供。使用 Skyline 时需满足其基础库要求。
> - 受微信原生 `<page-container>` 机制限制，**同一页面内同时只能存在一个 `<m-page-sheet>` 实例**；若需多弹层共存请使用 `<m-popup>`。
> - 如需 1:1 复刻 iOS `pageSheet` 底层页面真实缩小压叠效果，请在小程序中**开启 Skyline 渲染引擎**并配合原生 `wx://cupertino-modal` 路由使用。

## 关于 iOS 层叠缩放效果

- **WebView 模式**：原生 `page-container` 提供圆角、跟手下滑关闭与返回拦截，不会自动缩放底层页面；需要底层微缩效果时，可按下面的 `page-scale` 示例给宿主页面容器添加缩放类名。
- **Skyline 模式**：原生 iOS 风格层叠缩放应通过 `wx://cupertino-modal` 路由实现；路由弹出的页面与当前 WebView 抽屉是两种使用方式，需要按项目的 Skyline 配置接入。

### 可选 page-scale 示例（宿主页面按需使用）

将 `m-page-sheet` 放在缩放容器外部，避免 fixed、原生弹层的定位受到父级 transform 影响。关闭时在 after-leave 中移除缩放类，保证退场期间底层页面持续微缩。

```xml
<view class="page-shell {{pageScaled ? 'page-shell--scaled' : ''}}">
  <m-button bind:click="onOpenSheet">打开半屏页</m-button>
  <!-- 宿主页面其他内容 -->
</view>
<m-page-sheet visible="{{sheetVisible}}" bind:close="onCloseSheet" bind:after-leave="onSheetAfterLeave">
  <view>半屏页内容</view>
</m-page-sheet>
```

```ts
Page({
  data: { sheetVisible: false, pageScaled: false },
  onOpenSheet() { this.setData({ sheetVisible: true, pageScaled: true }); },
  onCloseSheet() { this.setData({ sheetVisible: false }); },
  onSheetAfterLeave() {
    if (!this.data.sheetVisible) this.setData({ pageScaled: false });
  },
});
```

```scss
/* 在宿主页面最外层容器上绑定类名 */
.page-shell {
  min-height: 100vh;
  background-color: var(--m-bg-page);
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1), border-radius 0.28s ease;
  transform-origin: center top;

  &--scaled {
    transform: scale(0.94);
    border-radius: 24rpx;
    overflow: hidden;
  }
}
```

## 引入

```json
{
  "usingComponents": {
    "m-page-sheet": "maple-weapp/page-sheet/index"
  }
}
```

## 使用

```xml
<m-page-sheet
  visible="{{visible}}"
  title="欢迎登录"
  subtitle="登录后开启云端同步"
  height="85vh"
  theme="{{theme}}"
  theme-vars="{{themeVars}}"
  bind:close="onClose"
>
  <view style="padding: 32rpx;">抽屉主体内容（自动支持内部滚动）</view>
</m-page-sheet>
```

## 属性（Props）

| 属性                | 类型              | 默认值    | 说明                                 |
| ------------------- | ----------------- | --------- | ------------------------------------ |
| overlay-blur | `Boolean` | `false` | 是否开启毛玻璃背景模糊遮罩 |
| overlay-style | `String` | `''` | 原生遮罩样式；覆盖默认模糊与背景 |
| visible             | `Boolean`         | `false`   | 是否展示抽屉                         |
| title               | `String`          | `''`      | 顶部主标题                           |
| subtitle            | `String`          | `''`      | 顶部副标题                           |
| height              | `String`          | `'88vh'`  | 抽屉高度（支持 `vh` / `rpx` / `px`） |
| round               | `Boolean`         | `true`    | 是否开启顶部圆角                     |
| overlay             | `Boolean`         | `true`    | 是否显示背景遮罩                     |
| close-on-slide-down | `Boolean`         | `true`    | 是否支持下滑手势关闭                 |
| show-handle         | `Boolean`         | `true`    | 是否显示顶部拖拽指示条               |
| show-close          | `Boolean`         | `true`    | 是否显示右上角关闭按钮               |
| theme               | `String`          | `'light'` | 透传主题模式：`light` / `dark`       |
| z-index             | `Number`          | `1000`    | 层级                                 |
| theme-vars          | `Object / String` | `{}`      | 主题 token 对象或 CSS 变量串         |

## 事件（Events）

在 `close` 回调中将外部 `visible` 设为 `false`。

| 事件名           | 参数 | 说明                                         |
| ---------------- | ---- | -------------------------------------------- |
| bind:close       | `-`  | 点击关闭、点击遮罩、下滑关闭或按返回键时触发 |
| bind:after-leave | `-`  | 离场动画完全结束时触发                       |

## 插槽与外部样式类

- **默认插槽**：抽屉内部可滚动内容区
- **`m-class`**：抽屉根节点外部样式类

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-overlay` | 预留类；原生遮罩使用 overlay-style |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-body` | 正文区域 |
| `m-class-footer` | 底部操作区 |

## CSS Variables

| 变量名              | 默认值                                 | 说明       |
| ------------------- | -------------------------------------- | ---------- |
| `--m-page-sheet-bg` | `var(--m-bg-container, #ffffff)` | 抽屉背景色 |

遮罩默认基础半透明；overlay-blur=true 时通过原生 overlay-style 同时输出 -webkit-backdrop-filter 与 backdrop-filter。show-handle 默认 true，可关闭。
