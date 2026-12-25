# IndexList 索引列表

用于城市选择、通讯录等长列表的字母索引快速定位，支持吸顶分组头与右侧滑动索引条。

## 引入

```json
{
  "usingComponents": {
    "m-index-list": "maple-weapp/index-list/index"
  }
}
```

## 代码演示

### 基础用法

传入按字母分组的 `groups` 数据即可渲染带右侧锚点条的索引列表。

```xml
<m-index-list
  groups="{{cityGroups}}"
  height="320px"
  sticky="{{true}}"
  bind:select="onSelect"
/>
```

```ts
Page({
  data: { cityGroups: [{index:'A',items:[{label:'阿坝'},{label:'安庆'},{label:'安顺'}]},{index:'B',items:[{label:'北京'},{label:'保定'},{label:'包头'}]},{index:'C',items:[{label:'成都'},{label:'长沙'},{label:'重庆'}]},{index:'H',items:[{label:'杭州'},{label:'合肥'},{label:'海口'}]},{index:'S',items:[{label:'上海'},{label:'苏州'},{label:'深圳'}]}] },
  onSelect(e: WechatMiniprogram.CustomEvent<{index:string}>) { console.log(e.detail.index); },
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| groups | Array | `[]` | 索引分组数据，每组包含 index、title 和 items |
| sticky | Boolean | `true` | 显示当前组的固定索引标题 |
| index-list | Array | `[]` | 索引项数组，groups 优先 |
| height | String | `'100vh'` | 滚动容器高度 |
| vibrate | Boolean | `true` | 选择索引时启用轻震动 |


### 使用说明

MIndexListGroup：index（唯一非空字符串）、title（可选）、items（label、desc、value）。相同 index 保留第一项；非法分组/条目忽略。
属性：groups=[]、sticky=true、height='100vh'、vibrate=true。请通过 groups 传入分组数据。
顶部固定条和组锚点统一显示纯 index；title 字段保留数据兼容，sticky=false 关闭固定条。普通滚动发 change `{index}`，索引触摸发 select `{index}`；条目发 item-click `{group:index,item}`。
支持 refreshAnchors()，动态内容高度变化后可调用；测量时以内部滚动容器为基准，已滚动时仍准确，卸载/过期结果不再回写。末组补充滚动空间，保证短组也能定位至顶部。
外部类 m-class / m-class-sticky / m-class-sidebar，支持 customStyle。vibrate=false 禁用震感。

吸顶与组锚点分别支持 --m-index-list-sticky-bg / --m-index-list-anchor-bg，默认消费不透明 --m-bg-color-secondarycontainer，浅深色自适应。自定义背景也应传入不透明实色，以免文字穿透。

### 组件行为说明

支持分组数据、顶部常驻一级标题、点击/连续滑动定位、字母气泡与可选震感。
