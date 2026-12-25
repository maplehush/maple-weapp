# SwipeCell 滑动操作

可左右滑动呼出快捷操作按钮的列表项容器，常用于收藏、置顶与删除操作。

## 引入

```json
{
  "usingComponents": {
    "m-swipe-cell": "maple-weapp/swipe-cell/index",
    "m-button": "maple-weapp/button/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 左滑删除与收藏

通过 `right` 插槽放置右侧操作按钮，组件自动测量插槽宽度。

```xml
<m-swipe-cell
  id="demoSwipe"
  wx:if="{{!deleted}}"
  bind:click="onCellClick"
>
  <m-cell
    title="左滑查看快捷操作"
    value="向左滑动"
  />
  <view
    slot="right"
    class="swipe-actions"
  >
    <view
      class="swipe-btn swipe-btn--primary"
      catchtap="onFavorite"
    >
      收藏
    </view>
    <view
      class="swipe-btn swipe-btn--danger"
      catchtap="onDelete"
    >
      删除
    </view>
  </view>
</m-swipe-cell>
<m-button
  wx:if="{{deleted}}"
  variant="text"
  color="primary"
  bind:click="onReset"
>
  重置
</m-button>
```

```css
.swipe-actions {
  display: flex;
  width: 320rpx;
  height: 100%;
}
.swipe-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 160rpx;
  height: 100%;
  color: #fff;
}
.swipe-btn--primary {
  background: var(--m-primary-color);
}
.swipe-btn--danger {
  background: var(--m-danger-color);
}
```

```ts
Page({
  data: { deleted: false },
  onCellClick(e: WechatMiniprogram.CustomEvent<{ position: string }>) {
    console.log(e.detail.position);
  },
  onFavorite() {
    this.selectComponent('#demoSwipe')?.close();
    wx.showToast({ title: '已收藏', icon: 'success' });
  },
  onDelete() {
    this.selectComponent('#demoSwipe')?.close();
    this.setData({ deleted: true });
  },
  onReset() {
    this.setData({ deleted: false });
  },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| disabled | Boolean | `false` | 禁用手势和点击操作，禁用时复位 |
| async-close | Boolean | `false` | 主体/侧边点击后由业务决定何时调用 close() |


### 使用说明


默认插槽为主体，left/right 为左右操作。超过对应宽度的 35% 时吸附展开，否则收起。open detail 为 `{ position: 'left' | 'right' }`，close 在已展开项收起时触发；相同展开状态不重复派发。click detail 为 `{ position: 'cell' | 'left' | 'right' }`。自动模式下点击展开的主体只收起，侧边操作先发 click 再收起；异步模式发 click 后保持展开，业务 await 确认完成再调用实例 close()。

触摸取消恢复手势开始状态；纵向手势不改变横向位移。拖动后短时抑制合成 tap，避免误删。ready、页面 show/resize 和手势开始时测量，插槽宽度动态变化后可调用 `_measureSlots()`。m-class/custom-style 定制根节点。WXS 手势需兼容的微信基础库，流畅度和页面滚动冲突应在真机验收；H5 文档站使用浏览器手势模拟。

### 组件行为说明

WXS 在视图层更新 translate3d，横竖方向锁保留页面纵向滚动；左右插槽自动测量宽度。
