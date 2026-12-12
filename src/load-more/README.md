# LoadMore 加载更多

列表底部四态组件，统一承接加载中、点击加载、无更多数据与失败重试。

## 引入

```json
{
  "usingComponents": {
    "m-load-more": "maple-weapp/load-more/index"
  }
}
```

## 使用

```xml
<m-load-more status="{{loadStatus}}" bind:retry="onRetry" />
```

## 属性（Props）

| 属性         | 类型     | 默认值                 | 说明                                          |
| ------------ | -------- | ---------------------- | --------------------------------------------- |
| status       | `String` | `'idle'`               | 状态：`idle` / `loading` / `nomore` / `error` |
| loading-text | `String` | `'正在加载更多...'`    | 各状态展示文案                                |
| nomore-text  | `String` | `'已经到底啦'`         | 各状态展示文案                                |
| error-text   | `String` | `'加载失败，轻触重试'` | 各状态展示文案                                |
| custom-style | `String` | `''`                   | 根节点内联样式                                |

## 事件（Events）

| 事件名     | 参数 | 说明                 |
| ---------- | ---- | -------------------- |
| bind:retry | `-`  | 失败态点击重试时触发 |

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

| 变量名                  | 默认值    | 说明       |
| ----------------------- | --------- | ---------- |
| `--m-load-more-padding` | `28rpx 0` | 上下内边距 |
