# PageSheet 原生层叠页抽屉

基于微信小程序原生 `<page-container>` 封装的高占比底部模态抽屉，天然支持跟手下滑关闭、安卓物理返回键拦截与压过自定义底栏。

> **渲染引擎与使用提示**
>
> - WebView 的原生 `page-container` 从基础库 `2.16.0` 起提供。使用 Skyline 时需满足其基础库要求。
> - 受微信原生 `<page-container>` 机制限制，**同一页面内同时只能存在一个 `<m-page-sheet>` 实例**；若需多弹层共存请使用 `<m-popup>`。
> - 如需 1:1 复刻 iOS `pageSheet` 底层页面真实缩小压叠效果，请在小程序中**开启 Skyline 渲染引擎**并配合原生 `wx://cupertino-modal` 路由使用。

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

## CSS Variables

| 变量名              | 默认值                                 | 说明       |
| ------------------- | -------------------------------------- | ---------- |
| `--m-page-sheet-bg` | `var(--m-bg-color-container, #ffffff)` | 抽屉背景色 |
