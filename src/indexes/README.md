# Indexes 字母索引

支持点击、连续滑动定位、分组吸顶、毛玻璃字母气泡与轻震感。

```json
{
  "usingComponents": {
    "m-indexes": "maple-weapp/indexes/index",
    "m-indexes-anchor": "maple-weapp/indexes-anchor/index"
  }
}
```

```xml
<m-indexes index-list="{{['A','B','C']}}" height="800rpx" bind:select="onSelect">
  <m-indexes-anchor index="A"><view>安庆</view><view>安阳</view></m-indexes-anchor>
  <m-indexes-anchor index="B"><view>北京</view><view>保定</view></m-indexes-anchor>
  <m-indexes-anchor index="C"><view>成都</view><view>长沙</view></m-indexes-anchor>
</m-indexes>
```

| Indexes 属性 | 默认值 | 说明                                          |
| ------------ | ------ | --------------------------------------------- |
| index-list   | []     | 唯一非空字符串索引列表，与 Anchor index 对应  |
| height       | 100vh  | 内部滚动容器高度                              |
| vibrate      | true   | 点击/滑动切换字母时轻震；平台不可用时静默降级 |

select detail 为 `{ index: string }`，触摸选择时派发；同一手势停留在同一字母不重复派发。普通滚动同步高亮，不触发震动。手势结束或取消 420ms 后隐藏气泡，卸载时清理定时器和过期测量。

| Anchor 属性 | 默认值   | 说明         |
| ----------- | -------- | ------------ |
| index       | 空字符串 | 分组字符     |
| sticky      | true     | 分组标题吸顶 |

Anchor 默认插槽承载整个分组内容；具名 title 插槽自定义标题。将城市列表放在对应 Anchor 内，保证下一组能自然推走上一组标题。父级通过关系节点调用子项自身测量，使用 scroll-top 定位，避免跨组件 ID 选择器限制。动态改变内容高度后可调用组件实例 `refreshAnchors()` 重新测量。

两组件支持 custom-style、m-class，父级默认插槽放置 Anchor。列表应具有足够内容高度；底部最后一组可能受原生 scroll-view 最大滚动范围限制，属于正常边界行为。

兼容说明：主组件已迁移为 [IndexList](../index-list/README.md)。旧路径和旧标签继续注册相同实现；indexList + Anchor 用法保留，不再作为独立组件重复计数。
