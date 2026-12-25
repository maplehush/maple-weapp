# Toast 轻提示

顶部悬浮的毛玻璃轻提示胶囊，支持常规、成功、警告、错误与加载中五种状态及命令式调用。

## 引入

```json
{
  "usingComponents": {
    "m-toast": "maple-weapp/toast/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 命令式调用

在页面放置 `<m-toast id="m-toast" />` 节点后，通过 `Toast` 工具函数随时唤起。

```xml
<m-toast id="m-toast" />

<m-cell-group inset="{{true}}">
  <m-cell
    title="文字提示"
    is-link="{{true}}"
    bind:click="onShowInfo"
  />
  <m-cell
    title="成功提示"
    is-link="{{true}}"
    bind:click="onShowSuccess"
  />
  <m-cell
    title="警告提示"
    is-link="{{true}}"
    bind:click="onShowWarning"
  />
  <m-cell
    title="加载中提示"
    is-link="{{true}}"
    bind:click="onShowLoading"
  />
</m-cell-group>
```

```ts
import { Toast } from 'maple-weapp';
Page({
  onShowInfo() {
    Toast.show({ context: this, title: '这是一条文字提示', icon: '', position: 'top' });
  },
  onShowSuccess() {
    Toast.success({ context: this, title: '保存成功', description: '内容已同步至云端' });
  },
  onShowWarning() {
    Toast.warning({ context: this, title: '请检查输入内容' });
  },
  onShowLoading() {
    Toast.loading({ context: this, title: '加载中…', position: 'top', duration: 1500 });
  },
  onUnload() {
    Toast.hide({ context: this });
  },
});
```

## API

### 命令式参数

Toast.show/info/success/warning/error/loading 均接收字符串或以下选项对象。

| 选项        | 类型             | 默认值       | 说明                                                       |
| ----------- | ---------------- | ------------ | ---------------------------------------------------------- |
| title       | String           | 空字符串     | 主文案，也支持 message                                     |
| theme       | String           | info         | info / success / warning / error / loading，也支持 type    |
| description | String           | 空字符串     | 次要说明                                                   |
| icon        | String           | 对应主题图标 | 空字符串隐藏图标                                           |
| position    | String           | top          | top / center                                               |
| surface     | String           | auto         | auto / dark / light。auto 在顶部跟随主题，居中采用深色磨砂 |
| direction   | String           | auto         | auto / row / column。居中有图标时自动竖排                  |
| duration    | Number           | 2200         | 自动关闭毫秒数，0 为持续显示                               |
| forbidClick | Boolean          | false        | 阻止整页点击和触摸穿透                                     |
| customStyle | String           | 空字符串     | 单次调用的行内样式                                         |
| context     | Page / Component | 当前页面     | 指定组件所在上下文                                         |
| selector    | String           | #m-toast     | 指定实例选择器                                             |

loading() 默认 position=center、duration=0、forbidClick=true，调用参数可以覆盖这些默认值。Toast.hide(options?) 与 Toast.clear(options?) 关闭实例。

message/type 与 title/theme 都可用于现有调用方。两者同时传入时 title/theme 优先。

### 组件属性

| 属性         | 类型   | 默认值   | 说明                                |
| ------------ | ------ | -------- | ----------------------------------- |
| z-index      | Number | 1200     | Portal 层级                         |
| custom-style | String | 空字符串 | 常驻样式，可与单次 customStyle 组合 |

### External Classes

| 类名            | 说明     |
| --------------- | -------- |
| m-class         | 提示卡片 |
| m-class-content | 正文区域 |
| m-class-icon    | 图标区域 |

### CSS Variables

| 变量              | 用途                          |
| ----------------- | ----------------------------- |
| --m-toast-bg      | 卡片背景                      |
| --m-toast-color   | 正文颜色                      |
| --m-toast-radius  | 卡片圆角                      |
| --m-toast-padding | 卡片内边距                    |
| --m-toast-shadow  | 卡片阴影                      |
| --m-toast-top     | 顶部位置，默认导航高度加 12px |

组件不提供业务事件或内容插槽。显示、关闭和销毁会清理定时器，主题变化会更新自动表面质感。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。

### 组件行为说明

通过 root-portal 展示顶部轻通知或居中提示，使用 Transition 完成入场和退出动画。
