# PagingList 分页列表

全功能纵向分页容器，内置下拉刷新、上拉分页加载、空状态与骨架屏管理，可通过 `refreshable` 与 `loadable` 按需开关。

## 引入

```json
{
  "usingComponents": {
    "m-paging-list": "maple-weapp/paging-list/index"
  }
}
```

## 代码演示

### 下拉刷新与上拉分页（默认）

默认同时开启下拉刷新与上拉触底加载。

```xml
<view style="position: relative; height: 520rpx">
  <m-paging-list
    mode="embedded"
    skeleton="{{skeleton}}"
    refreshing="{{refreshing}}"
    load-status="{{loadStatus}}"
    count="{{totalCount}}"
    bind:refresh="onRefresh"
    bind:load="onLoadMore"
  >
    <view
      wx:for="{{list}}"
      wx:key="id"
      class="list-item"
    >
      {{item.title}}
    </view>
  </m-paging-list>
</view>
```

### 仅开启下拉刷新

非分页页面（如个人中心、数据看板）只需将 `loadable` 设为 `false`，即可作为纯下拉刷新容器使用。

```xml
<view style="position: relative; height: 520rpx">
  <m-paging-list
    mode="embedded"
    refreshable="{{true}}"
    loadable="{{false}}"
    refreshing="{{dashboardRefreshing}}"
    bind:refresh="onDashboardRefresh"
  >
    <view class="dashboard-card">今日订单：{{dashboardOrders}}</view>
    <view class="dashboard-card">今日收入：¥{{dashboardIncome}}</view>
  </m-paging-list>
</view>
```

```ts
import {
  createListController,
  type MListController,
  type MScrollLoadStatus,
} from 'maple-weapp/common/utils/list-controller';
interface Item {
  id: number;
  title: string;
}
const controllers = new WeakMap<object, MListController<Item>>();
Page({
  data: {
    list: [] as Item[],
    skeleton: true,
    refreshing: false,
    loadStatus: 'idle' as MScrollLoadStatus,
    totalCount: 0,
    dashboardRefreshing: false,
    dashboardOrders: 24,
    dashboardIncome: 1280,
  },
  onLoad() {
    const controller = createListController<Item>({
      chunked: false,
      pageSize: 6,
      fetcher: async ({ page, pageSize }) => {
        await new Promise((resolve) => setTimeout(resolve, 650));
        return {
          items: Array.from(
            { length: Math.max(0, Math.min(pageSize, 18 - (page - 1) * pageSize)) },
            (_, index) => ({
              id: (page - 1) * pageSize + index + 1,
              title: '列表项目 ' + ((page - 1) * pageSize + index + 1),
            }),
          ),
          total: 18,
        };
      },
      onPatch: (patch) => this.setData(patch),
    });
    controllers.set(this, controller);
    void controller.init();
  },
  onRefresh() {
    void controllers.get(this)?.refresh();
  },
  onLoadMore() {
    void controllers.get(this)?.loadMore();
  },
  async onDashboardRefresh() {
    if (this.data.dashboardRefreshing) return;
    this.setData({ dashboardRefreshing: true });
    await new Promise((resolve) => setTimeout(resolve, 650));
    if (!controllers.has(this)) return;
    this.setData({
      dashboardRefreshing: false,
      dashboardOrders: this.data.dashboardOrders + 1,
      dashboardIncome: this.data.dashboardIncome + 80,
    });
  },
  onUnload() {
    controllers.get(this)?.dispose();
    controllers.delete(this);
  },
});
```

## API

### 刷新属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| mode | String | viewport | viewport / embedded / page |
| header-offset | Number / String | 0 | 避让透底导航的高度，单位 px；兼容旧的 px / rpx 字符串，推荐 Number |
| refreshable / refreshing | Boolean | true / false | 刷新开关及受控刷新态；业务结束或失败均设 false |
| refresher-threshold | Number | 64 | 下拉阈值 px，最小 1；原生刷新头高度固定为阈值 |
| refresher-variant | String | detailed | detailed / arc / dots，均使用纯 CSS 图形，无 WXS 或图标字体依赖 |
| refresher-background | String | transparent | 原生刷新区背景 |
| refresher-complete-delay | Number | 450 | 完成态停留 ms，0 立即回弹；加载态最少驻留 240ms |
| show-complete-icon / show-update-time | Boolean | true / true | 即时控制完成对勾与 detailed 更新时间 |
| pulling-text / ready-text | String | 下拉刷新 / 松开立即刷新 | 阈值两侧文案 |
| refreshing-text / complete-text | String | 正在刷新... / 刷新成功 | 加载及完成文案 |
| refresh-banner | String | 空 | 文案改变时展示提示 1500ms，260ms 退场；清空立即隐藏 |
| haptics | Boolean | true | 跨过刷新阈值时轻震动，可关闭 |

刷新状态为 pulling / ready / loading / complete，初始 pulling。下拉过程仅在显示边沿（dy > 8px）或刷新阈值状态变化时 setData，连续保持同一状态不更新视图。完成表示本次刷新结束，组件不判断接口成功与否。banner 使用独立计时，不会被刷新回弹提前隐藏。

旧 complete-duration、pull-text、release-text 仍可用，非 null 时分别优先于新 refresher-complete-delay、pulling-text、ready-text。loading-text 现在用于底部加载文案；顶部加载文案请使用 refreshing-text。

### 列表与加载属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| loadable / auto-load | Boolean | true / true | 渲染加载区 / 自动触底；关闭 auto-load 后可点击加载 |
| load-status | String | idle | idle / loading / no-more / error |
| idle-text | String | 上拉或点击加载更多 | 底部空闲文案 |
| loading-text | String | 正在加载更多... | 底部加载文案 |
| no-more-text | String | 没有更多内容了 | 底部结束文案 |
| error-text | String | 加载失败，点击重试 | 底部失败文案 |
| count / min-count-to-show-no-more | Number | 0 / 0 | 总条数与结束提示下限；no-more 且 0 < count < 下限时隐藏加载区 |
| lower-threshold | Number | 80 | 触底阈值 px |
| cache-extent / show-scrollbar | Number / Boolean | 1 / false | 透传原生缓冲配置与滚动条开关 |
| skeleton / empty / reloading | Boolean | false | 骨架 / 空态 / 旧内容半透明重载 |
| empty-preset | String | data | m-empty 空态类型；error 为错误态，其余未知类型回落到默认 |
| empty-title / empty-description | String | 空 | 非空时覆写默认空态文案 |
| empty-action-text | String | 重新加载 | 空态按钮文案；传空字符串隐藏按钮 |
| back-top / back-top-threshold | Boolean / Number | false / 260 | 回顶开关与显示阈值 px，支持 0 |

内容优先级 skeleton > empty > 列表；正常内容下加载区稳定渲染，刷新或重载不会卸载它。刷新/重载/骨架/空态期间不发出加载事件，error 不自动重试。

### 插槽、事件与方法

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

### createListController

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

### 样式与验证

--m-paging-list-bg、--m-paging-list-text-color、--m-paging-list-active-color、--m-paging-list-complete-color、--m-paging-list-banner-bg 可定制背景、文案及品牌色。箭头、旋转环和对勾均为纯 CSS；动画仅在对应状态生效。异步原生实例与定时器带过期保护，卸载会清理。

iOS 原生刷新与回弹必须真机验收：修改后在开发者工具清除编译缓存并重新编译，检查顶栏与工具栏贴合、轻拉即可看到刷新头、加载区不被 Footer 遮挡、完成对勾和更新时间开关即时生效。

### 毛玻璃顶栏刷新胶囊

非 page 模式的 header-offset > 0 时，原生刷新槽保留固定阈值高度，仅用于阻尼和触发；内置刷新内容只渲染在顶栏下方 10px 的毛玻璃胶囊中。下拉超过 8px 显示，加载和完成期间保持显示，回弹、取消或模式切换后隐藏。use-custom-refresher 对该胶囊也生效。结果 banner 放在胶囊下方，避免遮挡状态文案。

展台的控制面板统一为两列开关和三列等宽操作，七态演练使用四列状态网格并标识选中态；入口页在标题简介下提供 2×2 场景卡片。

### 组件行为说明

三段式列表容器，支持刷新、分页、空态和回顶部。viewport / embedded 使用父容器约束下的绝对定位 scroll-view；刷新头是 scroll-view 的直接子节点，显式设置 px 高度，保证刷新区与底部加载区可见。
