# DropdownMenu 下拉菜单

测量菜单栏底边，在其下方展开列表或自定义筛选面板。同一菜单同时只展开一项。

```json
{ "usingComponents": { "m-dropdown-menu": "maple-weapp/dropdown-menu/index", "m-dropdown-item": "maple-weapp/dropdown-item/index" } }
```

```xml
<m-dropdown-menu id="menu">
  <m-dropdown-item value="{{sort}}" options="{{sortOptions}}" bind:change="onSort" />
  <m-dropdown-item title="筛选"><view>自定义内容</view><m-button bind:click="onConfirm">确认</m-button></m-dropdown-item>
</m-dropdown-menu>
```

| 菜单属性 | 默认值 | 说明 |
| --- | --- | --- |
| z-index | 1100 | 浮层层级 |
| close-on-click-overlay | true | 点击遮罩关闭 |
| duration | 220 | 展开和收起时长，毫秒，支持 0 |

| 子项属性 | 默认值 | 说明 |
| --- | --- | --- |
| title | 空 | 固定标题；未指定时显示当前选中项 label |
| value | 空 | 受控的 string 或 number，保留值类型 |
| options | [] | `{ label, value, disabled? }[]` |
| disabled | false | 禁用菜单项 |

子项 change detail 为 `{ value, option }`，宿主更新 value。列表禁用项不触发事件；选择后自动关闭。默认插槽可放自定义筛选，重置/确认由业务处理；调用菜单实例 close() 收起。切后台、窗口尺寸变化时关闭。快速切换或关闭会取消尚未完成的测量与动画回调。m-class 与 custom-style 分别定制菜单和子项根节点。

浮层采用 fixed 定位。避免在带 transform、filter、overflow 裁切的祖先中使用，以免改变固定定位包含块或裁切浮层；页面布局变化后关闭并重新展开以重新测量。
