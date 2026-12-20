# SideBar 侧边栏

左侧主色指示条、邻接圆角、图标、红点/数字徽标及禁用项。

```json
{ "usingComponents": { "m-side-bar": "maple-weapp/side-bar/index", "m-side-bar-item": "maple-weapp/side-bar-item/index" } }
```
```xml
<m-side-bar value="{{active}}" bind:change="onChange"><m-side-bar-item label="推荐" dot="{{true}}"/><m-side-bar-item label="数码" badge="8"/><m-side-bar-item label="未开放" disabled="{{true}}"/></m-side-bar>
```

| SideBar 属性 | 默认值 | 说明 |
| --- | --- | --- |
| value | 0 | 受控选中值，使用严格相等比较 |
| width | 196rpx | 侧栏宽度；容器需要明确高度 |

change detail 为 `{ value, label }`，宿主需回传 value。重复选中不派发。

| SideBarItem 属性 | 默认值 | 说明 |
| --- | --- | --- |
| value | 空字符串 | 未指定或 null 时使用从 0 开始的顺序索引；可用字符串/数字 |
| label / icon | 空字符串 | 标题 / 前置图标 |
| badge | 空字符串 | 数字或文本徽标 |
| dot | false | 红点，优先于 badge |
| disabled | false | 禁用选择 |

默认插槽用于放入子项。两组件支持 custom-style 与 m-class。左右联动由宿主管理：change 回调更新受控值和右侧 scroll-view 的 scroll-into-view；右侧 bindscroll 按分组位置更新 value，不再写入 scroll-into-view，以避免循环滚动。展台包含完整示例。未匹配值时不选中任何项，也不标记邻接项。


激活项变化后，父组件通过子组件自身的测量将激活项滚入中间可视区，避免跨组件 ID 选择器失效。展台按实际分组高度联动，左侧点击锁 360ms，右侧滚后 120ms 同步，触底激活最后项；新触摸会主动解除点击锁，禁用项独立演示。
