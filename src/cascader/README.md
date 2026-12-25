# Cascader 级联选择器

用于省市区、组织架构等多层级树形数据的逐级点选，支持顶部已选路径切换。

## 引入

```json
{
  "usingComponents": {
    "m-cascader": "maple-weapp/cascader/index",
    "m-cell": "maple-weapp/cell/index"
  }
}
```

## 代码演示

### 省市区三级联动

传入树形 `options` 数据，选至末级节点自动触发 `bind:finish`。

```xml
<m-cell
  title="所在地区"
  value="{{areaText}}"
  is-link="{{true}}"
  bind:click="onOpenArea"
/>

<m-cascader
  visible="{{visible}}"
  title="选择所在地区"
  options="{{areaOptions}}"
  value="{{areaValue}}"
  bind:finish="onFinish"
  bind:visible-change="onVisibleChange"
/>
```

```ts
Page({
  data:{visible:false,areaText:'',areaValue:[] as (string|number)[],areaOptions:[{label:'浙江',value:'zj',children:[{label:'杭州',value:'hz',children:[{label:'西湖区',value:'xh'},{label:'滨江区',value:'bj'}]},{label:'宁波',value:'nb',children:[{label:'海曙区',value:'hs'}]}]},{label:'江苏',value:'js',children:[{label:'南京',value:'nj',children:[{label:'玄武区',value:'xw'}]}]}]},
  onOpenArea() {this.setData({visible:true});},
  onFinish(e:WechatMiniprogram.CustomEvent<{value:(string|number)[];label:string[]}>) {this.setData({areaValue:e.detail.value,areaText:e.detail.label.join(' / '),visible:false});},
  onVisibleChange(e:WechatMiniprogram.CustomEvent<{visible:boolean}>) {this.setData({visible:e.detail.visible});},
});
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme | String | `"tab"` | 取值与行为见使用说明 |
| visible | Boolean | `false` | 受控显示 |
| title | String | `"请选择"` | 取值与行为见使用说明 |
| placeholder | String | `"请选择"` | 取值与行为见使用说明 |
| options | Array | `[]` | MCascaderOption 树，value 可为字符串或数字 |
| value | Array | `[]` | 已确认路径数组，滚动或点选不会修改传入数组 |
| keys | Object | `{}` | label、value、children 字段名映射，渲染和选择均生效 |
| lazy | Boolean | `false` | 未标记 leaf=true 的节点等待加载，不提前完成 |

### tab / step 与层级滑动

新增 theme="tab"（默认）/ "step" 两种风格，step 为垂直步骤条。两种模式均使用原生 swiper 切换层级，用户水平滑动与路径点击同步 activeTab。每级保留各自选项与选中态，回到上级修改时截断旧分支；仍支持 keys 和 lazy。弹层高约 70vh，小屏自动限制，步骤区可滚动。
历史 theme="light"/"dark" 仍兼容，使用 tab 风格并指定配色。新增 colorScheme="light"/"dark" 可在 step/tab 风格下显式指定配色；未指定跟随全局主题，themeVars 保留。


根容器继承外层 Popup 圆角并裁剪；tab / step 两种模式使用相同底部弹层圆角。


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| title / placeholder | String | 请选择 | 标题 / 下一层 Tab 提示 |
默认节点字段为 label / value / children，disabled=true 不可选择。异步模式使用 lazy=true，在 pick 回调加载子级并以新 options 数组回传；最终叶节点必须标记 leaf=true。组件保留当前草稿并更新列表，返回上级或切换分支会裁掉后续路径。空 children 数组在同步模式视为叶节点。

| 事件            | detail                                                                      |
| --------------- | --------------------------------------------------------------------------- |
| pick            | `{ value, label, selectedOptions, level }`，level 为刚选择的层级，从 0 开始 |
| change / finish | 同上，选中末级时触发                                                        |
| close           | 空对象                                                                      |
| visible-change  | `{ visible: false }`                                                        |

每次打开从 value 恢复，用户关闭不提交草稿，末级确认后请求关闭。使用 m-class 与 custom-style 定制根节点。

弹层默认跟随 ConfigProvider 的当前主题与 Token；可通过 theme / theme-vars 显式覆盖。

### 组件行为说明

任意深度树形选择、路径 Tab 导航、字段映射与异步子级加载。
