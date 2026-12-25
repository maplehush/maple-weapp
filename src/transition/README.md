# Transition 过渡动画

使元素从一种状态平滑过渡到另一种状态，内置淡入、缩放与四向滑入预设动画。

## 引入

```json
{
  "usingComponents": {
    "m-transition": "maple-weapp/transition/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 预设动画

通过 `visible` 控制显隐，通过 `name` 选择内置过渡效果（`fade` / `fade-up` / `zoom` / `slide-up`）。

```xml
<m-button
  color="primary"
  data-name="fade"
  bind:click="onPlay"
>
  Fade
</m-button>
<m-button
  color="primary"
  data-name="fade-up"
  bind:click="onPlay"
>
  FadeUp
</m-button>
<m-button
  color="primary"
  data-name="zoom"
  bind:click="onPlay"
>
  Zoom
</m-button>
<m-button
  color="primary"
  data-name="slide-up"
  bind:click="onPlay"
>
  SlideUp
</m-button>

<m-transition
  visible="{{visible}}"
  name="{{animation}}"
  duration="{{260}}"
>
  <view class="transition-box">平滑过渡内容</view>
</m-transition>
```

```ts
Page({
  data: { visible: false, animation: 'fade-up' },
  onPlay(e: WechatMiniprogram.CustomEvent) {
    this.setData({ visible: false, animation: String(e.currentTarget.dataset.name) });
    wx.nextTick(() => this.setData({ visible: true }));
  },
});
```

## API

### 属性（Props）

| 属性            | 类型    | 默认值   | 说明                                                                                                 |
| --------------- | ------- | -------- | ---------------------------------------------------------------------------------------------------- |
| visible         | Boolean | false    | 是否显示                                                                                             |
| name            | String  | fade     | fade / fade-up / fade-down / zoom / dialog-bounce / slide-up / slide-down / slide-left / slide-right |
| duration        | Number  | 240      | 过渡时长，毫秒                                                                                       |
| destroy-on-hide | Boolean | false    | 退出后是否销毁内容；false 保留已挂载内容                                                             |
| custom-style    | String  | 空字符串 | 根节点样式                                                                                           |

### 事件（Events）

| 事件         | 说明                 |
| ------------ | -------------------- |
| before-enter | 入场准备             |
| enter        | 双帧后激活入场       |
| after-enter  | 入场完成，只触发一次 |
| before-leave | 退场准备             |
| leave        | 激活退场             |
| after-leave  | 退场完成，只触发一次 |

子节点冒泡的 transitionend 不会结束当前动画。缺少事件或 duration 为 0 时仍有兜底完成回调。快速反转时，被取消的一轮不会继续派发完成事件。

### External Classes

| 类名    | 说明                       |
| ------- | -------------------------- |
| m-class | 动画根节点；用于定位和布局 |

### CSS Variables

| Token                    | 默认值                            | 说明           |
| ------------------------ | --------------------------------- | -------------- |
| --m-motion-duration-fast | 150ms                             | 快速动效       |
| --m-motion-duration-mid  | 240ms                             | 中速动效       |
| --m-motion-duration-slow | 320ms                             | 慢速动效       |
| --m-motion-ease-out      | cubic-bezier(0.22, 1, 0.36, 1)    | 入场曲线       |
| --m-motion-ease-in       | cubic-bezier(0.4, 0, 1, 1)        | 退出曲线       |
| --m-motion-ease-in-out   | cubic-bezier(0.4, 0, 0.2, 1)      | 折叠与双向动效 |
| --m-motion-ease-spring   | cubic-bezier(0.34, 1.56, 0.64, 1) | 弹性曲线       |

### 原生微交互工具

```ts
import { animateShake, animatePulse } from 'maple-weapp';
// selector 位于该自定义组件内部。
Component({
  methods: {
    playFeedback() {
      animateShake(this, '.field');
      animatePulse(this, '.badge');
    },
  },
});
```

工具调用微信原生 animate，不通过 setData 逐帧通信。API 不可用时直接返回，完成后清理动画样式。

### 方法（Methods）

通过 visible 控制进出场，无需调用实例方法。


动效采用挂载初态后延迟 32ms 激活，退场保留视图，监听主动画节点的 transitionend 后清理；缺失事件时以动画时长 + 120ms 兜底。快速重开会作废旧回调，卸载会清理定时器，退场期间禁用点击。

enterDuration / leaveDuration 可分别覆盖进退场时长，默认 -1 表示沿用 duration；Dialog 和 Toast 使用 280ms / 220ms。仅主节点且达到当前阶段时长的原生过渡事件才能完成该阶段，避免子节点或旧事件提前结束。

### 组件行为说明

原生动画容器，使用双帧挂载、CSS 过渡、transitionend 和超时兜底。快速改变 visible 会取消旧任务；组件卸载后不会执行延迟写入。
