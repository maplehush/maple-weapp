# LoadMore 加载更多

用于列表底部的加载状态提示，支持加载中、已全部加载与点击重试三种状态。

## 引入

```json
{
  "usingComponents": {
    "m-load-more": "maple-weapp/load-more/index"
  }
}
```

## 代码演示

### 三种加载状态

通过 `status` 切换 `loading`、`no-more` 与 `error`。

```xml
<m-load-more status="loading" />
<m-load-more
  status="no-more"
  no-more-text="没有更多内容了"
/>
<m-load-more
  status="error"
  bind:retry="onRetry"
/>
```

```ts
Page({
  onRetry() {
    wx.showToast({ title: '已触发重试', icon: 'none' });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型     | 默认值                 | 说明                                          |
| ------------ | -------- | ---------------------- | --------------------------------------------- |
| status       | `String` | `'idle'`               | 状态：`idle` / `loading` / `nomore` / `error` |
| loading-text | `String` | `'正在加载更多...'`    | 各状态展示文案                                |
| nomore-text  | `String` | `'已经到底啦'`         | 各状态展示文案                                |
| error-text   | `String` | `null` | 各状态展示文案                                |
| custom-style | `String` | `''`                   | 根节点内联样式                                |

### 事件（Events）

| 事件名     | 参数 | 说明                 |
| ---------- | ---- | -------------------- |
| bind:load | `{}` | 空闲态点击加载时触发 |
| bind:retry | `-`  | 失败态点击重试时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

### CSS Variables

| 变量名                  | 默认值    | 说明       |
| ----------------------- | --------- | ---------- |
| `--m-load-more-padding` | `36rpx 24rpx` | 上下内边距 |

### 四态展示与文案

status 支持 idle / loading / no-more / error，旧 nomore 等同 no-more。idle 显示加载入口并在点击时发出 load；error 点击时发出 retry；其余状态不派发操作事件。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| idle-text | String | 上拉或点击加载更多 | 空闲文案 |
| no-more-text | String / String / 任意类型 | null | 优先覆盖旧 nomore-text |
| error-prefix | String | 加载失败， | 失败普通文案 |
| error-action-text | String | 点击重试 | 主色重试文案 |

显式传入旧 error-text 时整段显示该自定义文案，点击仍发出 retry。--m-load-more-font-size 默认 26rpx；--m-load-more-padding 默认 36rpx 24rpx。无更多状态显示两侧 64rpx 渐隐细线。


### 使用说明

列表底部四态组件，统一承接加载中、点击加载、无更多数据与失败重试。

### 组件行为说明

收尾细线使用全局边框色，加载文字使用次级文字色。保留 loading / nomore / error / idle 与重试事件，重试链接继续使用主色。
