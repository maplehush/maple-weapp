# Empty 空状态

用于列表无数据、搜索无结果或网络异常时的友好占位引导。

## 引入

```json
{
  "usingComponents": {
    "m-empty": "maple-weapp/empty/index",
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础空状态与操作按钮

通过 `description` 自定义提示文案，通过默认插槽放置重试或跳转按钮。

```xml
<m-empty description="暂无相关数据">
  <m-button
    color="primary"
    size="small"
    bind:click="onReload"
  >
    重新加载
  </m-button>
</m-empty>
```

```ts
Page({
  onReload() {
    wx.showToast({ title: '已重新加载示例', icon: 'none' });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型          | 默认值   | 说明                               |
| ------------ | ------------- | -------- | ---------------------------------- |
| preset       | String        | default  | default / search / network / error |
| compact      | Boolean       | false    | 紧凑虚线框卡片                     |
| icon         | String / null | null     | null 使用预设，空字符串隐藏图标    |
| title        | String / null | null     | null 使用预设，空字符串隐藏标题    |
| description  | String / null | null     | null 使用预设，空字符串隐藏描述    |
| action-text  | String        | 空字符串 | 显示操作按钮                       |
| custom-style | String        | 空字符串 | 根节点样式                         |

| preset  | 图标         | 标题           | 描述                         |
| ------- | ------------ | -------------- | ---------------------------- |
| default | image        | 暂无数据       | 当前列表还没有任何内容       |
| search  | search       | 未找到相关结果 | 换个关键词再试试吧           |
| network | wifi-off     | 网络连接异常   | 请检查网络设置后重新加载     |
| error   | circle-alert | 加载失败       | 服务开了一点小差，请稍后重试 |

### 事件（Events）

action 在内置操作按钮被点击时派发。

### Slots 与 External Classes

默认插槽可放置自定义按钮。m-class 为根节点，m-class-icon 为图标容器，m-class-content 为标题和描述。

### CSS Variables

--m-empty-padding 调整普通布局内边距，默认 72rpx 40rpx。compact 布局内边距为 40rpx 24rpx，背景和虚线使用全局语义变量。

### 组件行为说明

提供空列表、无搜索结果、网络异常与加载失败四套语义预设，并支持紧凑卡片布局。
