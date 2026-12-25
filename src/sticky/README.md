# Sticky 吸顶容器

当页面滚动超过指定偏移距离时，将内部元素固定在视口顶部。

## 引入

```json
{
  "usingComponents": {
    "m-sticky": "maple-weapp/sticky/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础吸顶

通过 `offset-top` 设置吸顶时距离顶部的像素值。

```xml
<m-sticky offset-top="{{0}}">
  <m-button color="primary">基础吸顶按钮</m-button>
</m-sticky>
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| offset-top | Number | `0` | 距视口顶部 px；负数/非法值归零 |
| z-index | Number | `99` | 吸顶层级 |
| disabled | Boolean | `false` | 禁用吸顶与状态观察 |


### 使用说明


change detail 为 `{ fixed: boolean }`，变化时派发；禁用时复位并报告 false。默认插槽承载内容，m-class/custom-style 定制根节点。实例 ready 后建立观察器，参数改变重建，卸载或禁用断开并忽略过期回调。观察器不支持时仍保留 CSS 吸顶能力。

受 CSS 吸顶规则约束，父容器需要足够长，祖先 overflow/transform 会影响吸附范围。当前 fixed 回调以页面视口为参照；内嵌 scroll-view 内 CSS 可吸顶，但应由宿主自行处理其局部滚动状态。

### 组件行为说明

原生 position: sticky 承担吸顶，IntersectionObserver 只报告状态，不用 JS 修改位置。
