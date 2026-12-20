# SwipeCell 滑动操作

WXS 在视图层更新 translate3d，横竖方向锁保留页面纵向滚动；左右插槽自动测量宽度。

```json
{ "usingComponents": { "m-swipe-cell": "maple-weapp/swipe-cell/index" } }
```

```xml
<m-swipe-cell id="item" async-close="{{true}}" bind:click="onAction">
  <view slot="left">收藏</view>
  <view>主体内容</view>
  <view slot="right">删除</view>
</m-swipe-cell>
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| disabled | false | 禁用手势和点击操作，禁用时复位 |
| async-close | false | 主体/侧边点击后由业务决定何时调用 close() |

默认插槽为主体，left/right 为左右操作。超过对应宽度的 35% 时吸附展开，否则收起。open detail 为 `{ position: 'left' | 'right' }`，close 在已展开项收起时触发；相同展开状态不重复派发。click detail 为 `{ position: 'cell' | 'left' | 'right' }`。自动模式下点击展开的主体只收起，侧边操作先发 click 再收起；异步模式发 click 后保持展开，业务 await 确认完成再调用实例 close()。

触摸取消恢复手势开始状态；纵向手势不改变横向位移。拖动后短时抑制合成 tap，避免误删。ready、页面 show/resize 和手势开始时测量，插槽宽度动态变化后可调用 `_measureSlots()`。m-class/custom-style 定制根节点。WXS 手势需兼容的微信基础库，流畅度和页面滚动冲突应在真机验收；H5 文档站使用浏览器手势模拟。
