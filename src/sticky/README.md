# Sticky 吸顶容器

原生 position: sticky 承担吸顶，IntersectionObserver 只报告状态，不用 JS 修改位置。

```json
{ "usingComponents": { "m-sticky": "maple-weapp/sticky/index" } }
```
```xml
<m-sticky offset-top="88" bind:change="onFixedChange"><view>吸顶内容</view></m-sticky>
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| offset-top | 0 | 距视口顶部 px；负数/非法值归零 |
| z-index | 99 | 吸顶层级 |
| disabled | false | 禁用吸顶与状态观察 |

change detail 为 `{ fixed: boolean }`，变化时派发；禁用时复位并报告 false。默认插槽承载内容，m-class/custom-style 定制根节点。实例 ready 后建立观察器，参数改变重建，卸载或禁用断开并忽略过期回调。观察器不支持时仍保留 CSS 吸顶能力。

受 CSS 吸顶规则约束，父容器需要足够长，祖先 overflow/transform 会影响吸附范围。当前 fixed 回调以页面视口为参照；内嵌 scroll-view 内 CSS 可吸顶，但应由宿主自行处理其局部滚动状态。
