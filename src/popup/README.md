# Popup 弹出层

通用的模态弹层容器，内置 `<root-portal>` 层级穿透，支持上下左右及居中五种弹出方向与底部安全区适配。

## 引入

```json
{
  "usingComponents": {
    "m-popup": "maple-weapp/popup/index",
    "m-button": "maple-weapp/button/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 弹出位置

通过 `placement` 设置弹出方向，支持 `bottom`、`top`、`left`、`right`、`center`。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="底部弹出"
    is-link="{{true}}"
    bind:click="onOpenBottom"
  />
  <m-cell
    title="居中弹出"
    is-link="{{true}}"
    bind:click="onOpenCenter"
  />
  <m-cell
    title="顶部弹出"
    is-link="{{true}}"
    bind:click="onOpenTop"
  />
  <m-cell
    title="右侧弹出"
    is-link="{{true}}"
    bind:click="onOpenRight"
  />
</m-cell-group>

<m-popup
  visible="{{visible}}"
  placement="{{placement}}"
  show-handle="{{placement === 'bottom'}}"
  bind:visible-change="onVisibleChange"
>
  <view class="popup-demo-body">
    弹层内容区域
    <m-button
      color="primary"
      bind:click="onClose"
    >
      关闭弹层
    </m-button>
  </view>
</m-popup>
```

```ts
Page({
  data: { visible: false, placement: 'bottom' },
  onOpenBottom() {
    this.setData({ visible: true, placement: 'bottom' });
  },
  onOpenCenter() {
    this.setData({ visible: true, placement: 'center' });
  },
  onOpenTop() {
    this.setData({ visible: true, placement: 'top' });
  },
  onOpenRight() {
    this.setData({ visible: true, placement: 'right' });
  },
  onClose() {
    this.setData({ visible: false });
  },
  onVisibleChange(e: WechatMiniprogram.CustomEvent<{ visible: boolean }>) {
    this.setData({ visible: e.detail.visible });
  },
});
```

```css
.popup-demo-body {
  min-height: 400rpx;
  padding: 48rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 48rpx;
}
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| visible | Boolean | false | 受控显示状态 |
| placement | String | bottom | top / left / center / bottom / right |
| title | String | 空 | 操作栏标题 |
| cancel-text | String | 空 | 左侧取消文案 |
| confirm-text | String | 空 | 右侧确认文案 |
| show-close | Boolean | false | 显示关闭按钮 |
| close-btn-position | String | top-right | top-right / bottom-center；后者仅 center 生效 |
| transparent | Boolean | false | 内容面板透明，移除背景与阴影 |
| overlay | Boolean | true | 显示遮罩 |
| overlay-blur | Boolean | false | 开启遮罩模糊 |
| close-on-overlay-click | Boolean | true | 点击遮罩请求关闭 |
| round | Boolean | true | 面板圆角 |
| show-handle | Boolean | false | 底部面板顶部拖拽指示条，仅视觉展示 |
| safe-area-inset-top | Boolean | true | top / left / right 保留上安全区 |
| safe-area-inset-bottom | Boolean | true | bottom / left / right 保留下安全区 |
| z-index | Number | 1000 | 弹层层级 |
| theme | String | light | Portal 主题：light / dark |
| theme-vars | Object 或 String | {} | CSS 变量对象或声明串 |
| custom-style | String | 空 | 根节点内联样式 |

### 事件（Events）

| 事件 | detail | 说明 |
| --- | --- | --- |
| visible-change | `{ visible: false, trigger }` | 请求关闭；trigger 为 overlay / cancel / close-btn |
| close | `{ trigger }` | 点击遮罩或关闭按钮，trigger 为 overlay / close-btn |
| cancel | 空 | 点击标题栏取消；同时请求隐藏 |
| confirm | 空 | 点击标题栏确认；不自动隐藏 |
| after-leave | 空 | 面板退出并卸载 Portal 后触发 |

一次显示周期内重复关闭请求会去重；重新显示后可再次触发。

### 插槽（Slots）

| 插槽 | 说明 |
| --- | --- |
| 默认 | 面板内容 |
| header | 未配置 title / cancel-text / confirm-text 时显示 |
| close | 替换 center + bottom-center 的关闭按钮内容 |

### 外部样式类

| 类名 | 说明 |
| --- | --- |
| m-class | 根节点 |
| m-class-content | 内容面板 |
| m-class-overlay | 遮罩 |

### 主题与动效

--m-popup-bg 覆盖面板背景，默认使用 --m-bg-elevated；--m-popup-overlay-bg 覆盖遮罩背景，默认使用 --m-bg-overlay。阴影使用 --m-shadow-popup，模糊使用 --m-overlay-blur。Portal 内显式传 theme / theme-vars，支持深浅色与品牌变量。

遮罩 fade 为 240ms；面板通过 m-transition 使用 300ms 五向动画：slide-up / slide-down / slide-left / slide-right / dialog-bounce。居中卡片和底部关闭按钮共用同一动画容器，一同弹性进入和退出。退出后卸载 Portal，快速重开会取消旧退出任务。左右面板仅内侧圆角，round=false 关闭圆角。

### 背景触摸穿透

lock-scroll 默认 true，保持原有锁屏行为。overlay=false 且 lock-scroll=false 时，弹层外部不拦截页面点击和滚动，面板内部仍阻止滚动穿透。Keyboard 默认使用此组合；开启 overlay 后遮罩继续拦截背景操作。


底部 round 面板统一使用 --m-popup-radius，默认回退 --m-radius-xl / 32rpx，并裁剪内部内容；round=false 保持直角。既有 m-transition 动画保持不变。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。
Popup 新增 enterDuration（默认 280ms）、leaveDuration（默认 220ms），支持 before-enter、enter、after-enter、before-leave、leave、after-leave 生命周期事件。默认继承 ConfigProvider 的 Portal 主题，可通过 theme / themeVars 显式覆盖。

closeable / close-position 是 show-close / close-btn-position 的兼容别名，新位置非空时优先。close-position 的有效默认值为 top-right；bottom-center 将关闭按钮放在圆角内容区外，使用深色半透明圆形背景与白边。use-close-slot=true 时使用 close 具名插槽。

### 组件行为说明

基于 root-portal 的受控弹出层，支持五向进出场、标题操作栏、透明海报和底部居中关闭按钮。
