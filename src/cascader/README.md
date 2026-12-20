# Cascader 级联选择器

任意深度树形选择、路径 Tab 导航、字段映射与异步子级加载。

```json
{ "usingComponents": { "m-cascader": "maple-weapp/cascader/index" } }
```

```xml
<m-cascader visible="{{visible}}" options="{{options}}" value="{{path}}" bind:pick="onPick" bind:finish="onFinish" bind:visible-change="onVisibleChange" />
```

| 属性                | 默认值 | 说明                                                |
| ------------------- | ------ | --------------------------------------------------- |
| visible             | false  | 受控显示                                            |
| options             | []     | MCascaderOption 树，value 可为字符串或数字          |
| value               | []     | 已确认路径数组，滚动或点选不会修改传入数组          |
| title / placeholder | 请选择 | 标题 / 下一层 Tab 提示                              |
| keys                | {}     | label、value、children 字段名映射，渲染和选择均生效 |
| lazy                | false  | 未标记 leaf=true 的节点等待加载，不提前完成         |

默认节点字段为 label / value / children，disabled=true 不可选择。异步模式使用 lazy=true，在 pick 回调加载子级并以新 options 数组回传；最终叶节点必须标记 leaf=true。组件保留当前草稿并更新列表，返回上级或切换分支会裁掉后续路径。空 children 数组在同步模式视为叶节点。

| 事件            | detail                                                                      |
| --------------- | --------------------------------------------------------------------------- |
| pick            | `{ value, label, selectedOptions, level }`，level 为刚选择的层级，从 0 开始 |
| change / finish | 同上，选中末级时触发                                                        |
| close           | 空对象                                                                      |
| visible-change  | `{ visible: false }`                                                        |

每次打开从 value 恢复，用户关闭不提交草稿，末级确认后请求关闭。使用 m-class 与 custom-style 定制根节点。

弹层默认跟随 ConfigProvider 的当前主题与 Token；可通过 theme / theme-vars 显式覆盖。

## tab / step 与层级滑动

新增 theme="tab"（默认）/ "step" 两种风格，step 为垂直步骤条。两种模式均使用原生 swiper 切换层级，用户水平滑动与路径点击同步 activeTab。每级保留各自选项与选中态，回到上级修改时截断旧分支；仍支持 keys 和 lazy。弹层高约 70vh，小屏自动限制，步骤区可滚动。
历史 theme="light"/"dark" 仍兼容，使用 tab 风格并指定配色。新增 colorScheme="light"/"dark" 可在 step/tab 风格下显式指定配色；未指定跟随全局主题，themeVars 保留。


根容器继承外层 Popup 圆角并裁剪；tab / step 两种模式使用相同底部弹层圆角。
