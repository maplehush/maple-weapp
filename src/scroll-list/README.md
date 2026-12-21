# ScrollList 滚动列表

轻量级纯滚动容器，默认纵向滚动（`vertical`），支持切换为横向滚动（`horizontal`）。横向模式下内置 WXS 视图层驱动的底部联动进度指示条；纵向模式下强制不显示底部指示条。

> 若需要下拉刷新、上拉分页加载、骨架屏与空状态管理，请使用 [`PagingList 分页列表`](/components/paging-list)。

## 引入

```json
{
  "usingComponents": {
    "m-scroll-list": "maple-weapp/scroll-list/index"
  }
}
```

## 代码演示

### 纵向滚动（默认）

纵向模式需指定 `height`，即使设置 `indicator="{{true}}"` 也不会显示底部指示条。

```html
<m-scroll-list height="360rpx" bind:bottom="onReachBottom">
  <view wx:for="{{list}}" wx:key="id" class="item">{{item.title}}</view>
</m-scroll-list>
```

### 横向滚动（带底部联动指示条）

设置 `direction="horizontal"` 开启横向滚动，底部指示条会随滚动实时同步进度。

```html
<m-scroll-list
  direction="horizontal"
  indicator="{{true}}"
  indicator-width="{{84}}"
  indicator-bar-width="{{32}}"
  bind:right="onReachRight"
>
  <view wx:for="{{cards}}" wx:key="id" class="card">{{item.name}}</view>
</m-scroll-list>
```

## 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| :--- | :--- | :--- | :--- |
| direction | String | `vertical` | 滚动方向，可选 `vertical` / `horizontal` |
| height | String \| Number | `''` | 容器高度，纵向滚动时建议必传（如 `480rpx`） |
| width | String \| Number | `100%` | 容器宽度 |
| indicator | Boolean | `true` | 是否显示底部进度指示条（仅 `horizontal` 下生效，`vertical` 下恒不显示） |
| indicator-width | Number | `80` | 指示条轨道总宽度（单位 `rpx`） |
| indicator-bar-width | Number | `32` | 指示条高亮滑块宽度（单位 `rpx`） |
| indicator-color | String | `''` | 轨道底色，默认读取 `--m-border-color` |
| indicator-active-color | String | `''` | 滑块高亮色，默认读取 `--m-primary-color` |
| show-scrollbar | Boolean | `false` | 是否显示原生滚动条 |
| bounces | Boolean | `true` | 是否开启边缘回弹（iOS） |
| upper-threshold | Number | `50` | 距首端多远时触发触边事件（单位 `px`） |
| lower-threshold | Number | `50` | 距末端多远时触发触边事件（单位 `px`） |
| scroll-with-animation | Boolean | `true` | 调用滚动方法时是否使用过渡动画 |

## 事件（Events）

| 事件名 | 说明 | 回调参数 |
| :--- | :--- | :--- |
| bind:scroll | 滚动时触发 | `event.detail`（原生 `scroll-view` 详情） |
| bind:top | 纵向滚动到顶部时触发 | `{}` |
| bind:bottom | 纵向滚动到底部时触发 | `{}` |
| bind:left | 横向滚动到最左侧时触发 | `{}` |
| bind:right | 横向滚动到最右侧时触发 | `{}` |
| bind:upper | 滚动到首端时触发（通用） | `{ direction }` |
| bind:lower | 滚动到末端时触发（通用） | `{ direction }` |

## 方法（Methods）

| 方法名 | 说明 | 参数 |
| :--- | :--- | :--- |
| scrollToStart | 滚动回起点 | — |
| scrollTo | 滚动到指定像素位置 | `offset: number` |

## 外部样式类

`m-class`：根节点；`m-class-content`：内容；`m-class-footer`：横向指示条容器。

横向内容项请设置固定宽度及 `flex-shrink: 0`。指示条位移由 WXS 更新样式，scroll 事件仍会向业务层转发。
