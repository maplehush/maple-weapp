# PagingList 分页列表

三段式列表容器，支持刷新、分页、空态和回顶部。viewport / embedded 使用父容器约束下的绝对定位 scroll-view；刷新头是 scroll-view 的直接子节点，显式设置 px 高度，以修复 iOS 下刷新区与底部加载区不可见的问题。

## 引入与使用

```json
{ "usingComponents": { "m-paging-list": "maple-weapp/paging-list/index" } }
```

```xml
<m-paging-list mode="viewport" refreshing="{{refreshing}}" skeleton="{{skeleton}}" empty="{{empty}}" empty-preset="{{emptyPreset}}" load-status="{{loadStatus}}" count="{{totalCount}}" reloading="{{reloading}}" refresher-complete-delay="450" back-top="{{true}}" bind:refresh="onRefresh" bind:load="onLoadMore" bind:retry="onRetry" bind:empty-action="onRetry">
  <view slot="header"><m-navbar title="列表" fixed="{{false}}" placeholder="{{false}}"/><view>工具栏</view></view>
  <block wx:for="{{pages}}" wx:for-item="chunk" wx:for-index="pIdx"><view wx:for="{{chunk}}" wx:key="id">{{item.title}}</view></block>
  <view slot="skeleton">骨架内容</view>
  <view slot="footer">固定底栏</view>
</m-paging-list>
```

嵌入 header 槽位的 Navbar 必须关闭 fixed 与 placeholder，工具栏也放在 header 内。embedded 的父容器须有明确高度；viewport 填满视口。page 使用页面原生滚动，不渲染头尾槽位，页面自行布局。

## 刷新属性

| 属性                                  | 默认值                  | 说明                                                               |
| ------------------------------------- | ----------------------- | ------------------------------------------------------------------ |
| mode                                  | viewport                | viewport / embedded / page                                         |
| header-offset                         | 0                       | 避让透底导航的高度，单位 px；兼容旧的 px / rpx 字符串，推荐 Number |
| refreshable / refreshing              | true / false            | 刷新开关及受控刷新态；业务结束或失败均设 false                     |
| refresher-threshold                   | 64                      | 下拉阈值 px，最小 1；原生刷新头高度固定为阈值                      |
| refresher-variant                     | detailed                | detailed / arc / dots，均使用纯 CSS 图形，无 WXS 或图标字体依赖    |
| refresher-background                  | transparent             | 原生刷新区背景                                                     |
| refresher-complete-delay              | 450                     | 完成态停留 ms，0 立即回弹；加载态最少驻留 240ms                    |
| show-complete-icon / show-update-time | true / true             | 即时控制完成对勾与 detailed 更新时间                               |
| pulling-text / ready-text             | 下拉刷新 / 松开立即刷新 | 阈值两侧文案                                                       |
| refreshing-text / complete-text       | 正在刷新... / 刷新成功  | 加载及完成文案                                                     |
| refresh-banner                        | 空                      | 文案改变时展示提示 1500ms，260ms 退场；清空立即隐藏                |
| haptics                               | true                    | 跨过刷新阈值时轻震动，可关闭                                       |

刷新状态为 pulling / ready / loading / complete，初始 pulling。下拉过程仅在显示边沿（dy > 8px）或刷新阈值状态变化时 setData，连续保持同一状态不更新视图。完成表示本次刷新结束，组件不判断接口成功与否。banner 使用独立计时，不会被刷新回弹提前隐藏。

旧 complete-duration、pull-text、release-text 仍可用，非 null 时分别优先于新 refresher-complete-delay、pulling-text、ready-text。loading-text 现在用于底部加载文案；顶部加载文案请使用 refreshing-text。

## 列表与加载属性

| 属性                              | 默认值             | 说明                                                          |
| --------------------------------- | ------------------ | ------------------------------------------------------------- |
| loadable / auto-load              | true / true        | 渲染加载区 / 自动触底；关闭 auto-load 后可点击加载            |
| load-status                       | idle               | idle / loading / no-more / error                              |
| idle-text                         | 上拉或点击加载更多 | 底部空闲文案                                                  |
| loading-text                      | 正在加载更多...    | 底部加载文案                                                  |
| no-more-text                      | 没有更多内容了     | 底部结束文案                                                  |
| error-text                        | 加载失败，点击重试 | 底部失败文案                                                  |
| count / min-count-to-show-no-more | 0 / 0              | 总条数与结束提示下限；no-more 且 0 < count < 下限时隐藏加载区 |
| lower-threshold                   | 80                 | 触底阈值 px                                                   |
| cache-extent / show-scrollbar     | 1 / false          | 透传原生缓冲配置与滚动条开关                                  |
| skeleton / empty / reloading      | false              | 骨架 / 空态 / 旧内容半透明重载                                |
| empty-preset                      | data               | m-empty 空态类型；error 为错误态，其余未知类型回落到默认      |
| empty-title / empty-description   | 空                 | 非空时覆写默认空态文案                                        |
| empty-action-text                 | 重新加载           | 空态按钮文案；传空字符串隐藏按钮                              |
| back-top / back-top-threshold     | false / 260        | 回顶开关与显示阈值 px，支持 0                                 |

内容优先级 skeleton > empty > 列表；正常内容下加载区稳定渲染，刷新或重载不会卸载它。刷新/重载/骨架/空态期间不发出加载事件，error 不自动重试。

## 插槽、事件与方法

默认插槽为列表内容，header / footer 用于非 page 模式固定区域，skeleton 提供骨架。自定义 refresher / empty / load-more 插槽分别需要 use-custom-refresher / use-custom-empty / use-custom-load-more=true（默认 false），关闭时使用内置内容。

| 事件         | detail                        | 说明                                                  |
| ------------ | ----------------------------- | ----------------------------------------------------- |
| refresh      | { source: 'pull' }            | 原生下拉触发，业务更新 refreshing                     |
| load         | { source: 'scroll' 或 'tap' } | 自动触底或点击加载                                    |
| retry        | { source: 'load-more' }       | 底部错误重试，仅派发一次                              |
| empty-action | {}                            | 空态按钮点击；业务显式绑定重试，避免与 retry 双重触发 |
| scroll       | 原生滚动 detail               | 滚动信息透传                                          |

scrollToTop(animated=true) 使用缓存 ScrollViewContext，缺失或不可用时交替设置 0.01/0，page 模式调用 wx.pageScrollTo。内置 BackTop 关闭自身自动滚动，由容器统一处理一次。

page 模式需页面开启 enablePullDownRefresh，把 onPullDownRefresh / onReachBottom / onPageScroll 分别转发到实例 onRefresherRefresh() / onScrollToLower() / onScroll({detail:event})。自定义刷新头仅用于内部 scroll-view；page 刷新结束停止页面原生下拉动画。

外部样式类：m-class、m-class-header、m-class-body（中部区域）、m-class-footer、m-class-refresher。

## createListController

| 选项                   | 默认值        | 说明                                                               |
| ---------------------- | ------------- | ------------------------------------------------------------------ |
| pageSize / initialPage | 20 / 1        | 正整数每页条数、非负起始页                                         |
| chunked                | true          | 二维切片，后续页只下发 pages[index]；false 下发完整 list           |
| dataKey                | pages 或 list | 列表 setData 字段路径，可使用 feeds[0].pages；状态字段仍在补丁根层 |
| minCountToShowNoMore   | 0             | 少于该条数不显示 no-more，但依然停止翻页                           |
| fetcher                | 必填          | ({ page, pageSize }) => Promise<{ items, hasMore?, total? }>       |
| onPatch                | 必填          | 业务把增量补丁传入 setData                                         |

方法：init 首屏、refresh 刷新、reload 保留旧数据切换筛选、loadMore 下一页、retry 重试失败的原请求、reset 清空并使旧请求失效、dispose 永久停止通知并释放内部数据、getCount/getItems 读取计数/扁平数组快照。getItems 返回新数组，条目对象不做深拷贝。

hasMore 优先于 total，否则按本页条数判断；空页一定停止继续翻页。首屏失败使用 emptyPreset=error，追加失败保留旧数据且 loadStatus=error。刷新失败保留旧内容及原分页边界。所有加载期间阻止触底插队，新 init/refresh/reload 会使旧响应失效。后续二维补丁大小与当前页大小相关；扁平模式和 getItems 都需要合并已有数据。请求不会被物理取消，离开页面须 dispose。

## 样式与验证

--m-paging-list-bg、--m-paging-list-text-color、--m-paging-list-active-color、--m-paging-list-complete-color、--m-paging-list-banner-bg 可定制背景、文案及品牌色。箭头、旋转环和对勾均为纯 CSS；动画仅在对应状态生效。异步原生实例与定时器带过期保护，卸载会清理。

iOS 原生刷新与回弹必须真机验收：修改后在开发者工具清除编译缓存并重新编译，检查顶栏与工具栏贴合、轻拉即可看到刷新头、加载区不被 Footer 遮挡、完成对勾和更新时间开关即时生效。

## 毛玻璃顶栏刷新胶囊

非 page 模式的 header-offset > 0 时，原生刷新槽保留固定阈值高度，仅用于阻尼和触发；内置刷新内容只渲染在顶栏下方 10px 的毛玻璃胶囊中。下拉超过 8px 显示，加载和完成期间保持显示，回弹、取消或模式切换后隐藏。use-custom-refresher 对该胶囊也生效。结果 banner 放在胶囊下方，避免遮挡状态文案。

展台的控制面板统一为两列开关和三列等宽操作，七态演练使用四列状态网格并标识选中态；入口页在标题简介下提供 2×2 场景卡片。


## 状态栏与 Navbar 回顶联动

`enable-back-to-top` 默认 true，透传至原生 scroll-view，支持 iOS 单击顶部状态栏回顶。多 Tab 常驻列表应使用 `enable-back-to-top="{{activeTab === index}}"`，仅当前可见列表启用。page 模式由页面原生滚动接管。

```xml
<m-paging-list id="list" mode="viewport">
  <m-navbar slot="header" title="双击标题回顶" fixed="{{false}}" placeholder="{{false}}" auto-back-top="{{false}}" />
  <!-- 列表内容 -->
</m-paging-list>
```

header 容器自动承接 Navbar 的冒泡 back-top，调用 `scrollToTop(true)`。Navbar 的 auto-back-top 设为 false，避免同时滚动页面与内部列表。外置毛玻璃顶栏或多 Tab 顶栏需手动绑定 back-top，选择当前列表实例调用 scrollToTop(true)。展台已提供两种接法。

### 仅开启下拉刷新（非分页页面）

`<m-paging-list>` 默认同时开启下拉刷新与上拉分页。若仅需要下拉刷新（如个人中心、数据看板等非分页页面），将 `loadable` 设为 `false` 即可：

```xml
<m-paging-list
  refreshable="{{true}}"
  loadable="{{false}}"
  refreshing="{{refreshing}}"
  bind:refresh="onRefresh"
>
  <view class="dashboard-card">非列表页内容区域</view>
</m-paging-list>
```


`refreshable` 控制下拉刷新，`loadable` 控制分页事件与底部加载状态；两者可以独立关闭。`viewport` / `embedded` 模式需让父容器提供确定高度，`mode="page"` 使用页面滚动与页面下拉刷新配置。
