# IndexList 索引列表

支持分组数据、顶部常驻一级标题、点击/连续滑动定位、字母气泡与可选震感。

```json
{ "usingComponents": { "m-index-list": "maple-weapp/index-list/index" } }
```

```xml
<m-index-list groups="{{groups}}" height="800rpx" sticky bind:change="onChange" bind:select="onSelect" bind:item-click="onItem" />
```

MIndexListGroup：index（唯一非空字符串）、title（可选）、items（label、desc、value）。相同 index 保留第一项；非法分组/条目忽略。
属性：groups=[]、sticky=true、height='100vh'、vibrate=true。旧 indexList=[] 和默认插槽 + m-indexes-anchor 继续支持，groups 非空时优先渲染分组数据。Anchor 同时关联新旧父组件。
顶部固定条和组锚点统一显示纯 index；title 字段保留数据兼容，sticky=false 关闭固定条。普通滚动发 change `{index}`，索引触摸发 select `{index}`；条目发 item-click `{group:index,item}`。
支持 refreshAnchors()，动态内容高度变化后可调用；测量时以内部滚动容器为基准，已滚动时仍准确，卸载/过期结果不再回写。末组补充滚动空间，保证短组也能定位至顶部。
外部类 m-class / m-class-sticky / m-class-sidebar，支持 customStyle。vibrate=false 禁用震感。
旧路径 maple-weapp/indexes/index、旧标签 m-indexes 继续可用，与新入口共享同一实现；文档主入口统一 /components/index-list，旧文档 URL 保留兼容，不重复计入组件数量。

吸顶与组锚点分别支持 --m-index-list-sticky-bg / --m-index-list-anchor-bg，默认消费不透明 --m-bg-color-secondarycontainer，浅深色自适应。自定义背景也应传入不透明实色，以免文字穿透。
