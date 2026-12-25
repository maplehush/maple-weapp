# PageSheet 原生层叠页抽屉

类 iOS 模态层叠抽屉容器，提供顶部标题栏、关闭按钮与独立可滚动正文区，适合承载完整表单或详情页。

## 引入

```json
{
  "usingComponents": {
    "m-page-sheet": "maple-weapp/page-sheet/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 层叠详情抽屉

通过 `visible` 与 `title` 唤起带独立滚动区的层叠抽屉。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="打开层叠页抽屉"
    is-link="{{true}}"
    bind:click="onOpen"
  />
</m-cell-group>

<m-page-sheet
  visible="{{visible}}"
  title="服务协议与说明"
  height="85vh"
  bind:close="onClose"
>
  <view
    wx:for="{{paragraphs}}"
    wx:key="*this"
    class="sheet-body"
  >
    {{item}}
  </view>
</m-page-sheet>
```

```ts
Page({
  data: {
    visible: false,
    paragraphs: Array.from(
      { length: 16 },
      (_, index) =>
        '服务说明 ' +
        (index + 1) +
        '：层叠抽屉内的可滚动正文内容。此处用于演示详情阅读与独立滚动。',
    ),
  },
  onOpen() {
    this.setData({ visible: true });
  },
  onClose() {
    this.setData({ visible: false });
  },
});
```

```css
.sheet-body {
  padding: 32rpx;
  font-size: 26rpx;
  line-height: 1.7;
}
```

## API

### 属性（Props）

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

### 事件（Events）

在 `close` 回调中将外部 `visible` 设为 `false`。

| 事件名           | 参数 | 说明                                         |
| ---------------- | ---- | -------------------------------------------- |
| bind:close       | `-`  | 点击关闭、点击遮罩、下滑关闭或按返回键时触发 |
| bind:after-leave | `-`  | 离场动画完全结束时触发                       |

### 插槽与外部样式类

- **默认插槽**：抽屉内部可滚动内容区
- **`m-class`**：抽屉根节点外部样式类

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-overlay` | 预留类；原生遮罩使用 overlay-style |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-body` | 正文区域 |
| `m-class-footer` | 底部操作区 |

### CSS Variables

| 变量名              | 默认值                                 | 说明       |
| ------------------- | -------------------------------------- | ---------- |
| `--m-page-sheet-bg` | `var(--m-bg-container, #ffffff)` | 抽屉背景色 |

遮罩默认基础半透明；overlay-blur=true 时通过原生 overlay-style 同时输出 -webkit-backdrop-filter 与 backdrop-filter。show-handle 默认 true，可关闭。


### 使用说明

基于微信小程序原生 `<page-container>` 封装的高占比底部模态抽屉，天然支持跟手下滑关闭、安卓物理返回键拦截与压过自定义底栏。

> **渲染引擎与使用提示**
>
> - WebView 的原生 `page-container` 从基础库 `2.16.0` 起提供。使用 Skyline 时需满足其基础库要求。
> - 受微信原生 `<page-container>` 机制限制，**同一页面内同时只能存在一个 `<m-page-sheet>` 实例**；若需多弹层共存请使用 `<m-popup>`。
> - 如需 1:1 复刻 iOS `pageSheet` 底层页面真实缩小压叠效果，请在小程序中**开启 Skyline 渲染引擎**并配合原生 `wx://cupertino-modal` 路由使用。

### 组件行为说明

支持`overlay-blur`（Boolean，默认 false），通过原生 page-container 的 overlay-style 实现毛玻璃；保留原生返回拦截、下拉关闭和 after-leave。支持`overlay-style`（String，默认空），用于直接覆盖原生遮罩样式。原生遮罩没有可绑定的 WXML 节点，因此 m-class-overlay 为预留类，请使用 overlay-style 定制。m-class-header / m-class-body / m-class-footer 对应标题、滚动正文、支持footer 插槽。主体使用提亮浮层与微投影，拖拽条为 72rpx × 8rpx，使用边框色与浅灰兜底。
