# PullRefresh 下拉刷新

原生滚动与下拉刷新容器。宿主处理 refresh 后更新 loading。可通过组件实例的 scrollToTop() 平滑回顶。

## 引入

```json
{
  "usingComponents": {
    "m-pull-refresh": "maple-weapp/pull-refresh/index"
  }
}
```

## 使用

```xml
<m-pull-refresh loading="{{loading}}" bind:refresh="onRefresh" bind:scroll-to-lower="onLoadMore">
  <view>列表内容</view>
</m-pull-refresh>
```

## 属性（Props）

| 属性            | 类型      | 默认值             | 说明                     |
| --------------- | --------- | ------------------ | ------------------------ |
| loading         | `Boolean` | `false`            | 外部控制的刷新状态       |
| height          | `String`  | `'100vh'`          | 滚动容器高度，如 `100vh` |
| offset-top      | `Number`  | `0`                | 顶部偏移（px）           |
| threshold       | `Number`  | `56`               | 下拉刷新阈值（px）       |
| lower-threshold | `Number`  | `140`              | 触底事件阈值（px）       |
| pulling-text    | `String`  | `'下拉刷新'`       | 下拉过程提示             |
| ready-text      | `String`  | `'松开立即刷新'`   | 达到刷新阈值时的提示     |
| refreshing-text | `String`  | `'正在刷新...'`    | 刷新中提示               |
| done-text       | `String`  | `'已更新最新内容'` | 刷新完成提示             |
| custom-style    | `String`  | `''`               | 根节点内联样式           |

## 事件（Events）

| 事件名               | 参数                    | 说明                 |
| -------------------- | ----------------------- | -------------------- |
| bind:refresh         | —                       | 触发下拉刷新         |
| bind:scroll          | `{ scrollTop: number }` | 滚动时触发           |
| bind:scroll-to-lower | —                       | 滚动到下方阈值时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

无单独列出的组件变量。
