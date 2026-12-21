# FloatingPanel 浮动吸附面板

WXS 阻尼拖拽、多档高度吸附，内部 scroll-view 可独立滚动。

```xml
<m-floating-panel id="panel" anchors="{{[120, 360, 580]}}" bind:height-change="onHeight">
  <view>列表内容</view>
</m-floating-panel>
```

| 属性                | 默认值        | 说明                                                           |
| ------------------- | ------------- | -------------------------------------------------------------- |
| anchors             | [100,360,600] | 正有限数字 px，自动排序、去重，最小 48px；全部非法则回退默认值 |
| height              | 0             | 初始或外部高度，0 取最低档；合法中间高度可精确设置             |
| contentDraggable    | false         | 内容区参与面板拖动                                             |
| showHeader          | true          | 显示拖拽把手，支持 header 插槽                                 |
| zIndex              | 100           | 层级                                                           |
| safeAreaInsetBottom | true          | 底部安全区                                                     |

`this.selectComponent('#panel').setHeight(360)` 平滑设置高度，限制在档位范围内；非法数值忽略，相同高度不重复发事件。
事件 height-change 携带 `{height}`，仅用户松手或命令式改变时触发，外部属性同步不回发事件。
默认插槽为内容，外部类 m-class / m-class-header / m-class-content，支持 customStyle。

超出上下限采用 0.25 阻尼，慢速拖动按最近档位吸附，快速释放根据最近一段速度预测档位；停顿后释放不保留旧惯性。取消或多指中断恢复原高度。外部 height、anchors 或配置变化会中断旧拖动，避免旧结束事件覆盖新状态。
内容区拖动关闭时仅滚动列表；开启时，未到最高档向上展开，到最高档正常滚动；列表顶部向下收起。横向手势保留给内容。建议有复杂轮播、地图等交互时保持 contentDraggable=false。
可滚动高度随可见高度更新，避免低档时内容底部被裁掉而无法滚达；安全区计入总高度。使用 fixed 定位，挂载在页面顶层；设置档位时应考虑当前屏幕和导航栏高度。拖动仅在视图层修改样式，实际流畅度需真机验证。

顶部默认短杠为 72rpx × 8rpx，拖拽热区高 48rpx。短杠独立渲染；header 插槽用于追加自定义头部，showHeader=false 时整体隐藏。手势和内容高度继续使用实际测得的头部尺寸。
