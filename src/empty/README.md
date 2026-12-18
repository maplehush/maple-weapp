# Empty 空状态

## 阶段 C 升级

图标区使用一级透明填充圆形托底，主次文案消费全局语义文字变量。新增 m-class-icon / m-class-content。保留 compact、操作按钮和插槽。

暂无数据或网络异常时的通用空态占位视图，支持操作按钮及默认插槽。

## 引入

```json
{
  "usingComponents": {
    "m-empty": "maple-weapp/empty/index"
  }
}
```

## 使用

```xml
<m-empty title="暂无数据" description="换个关键词试试吧" />
```

## 属性（Props）

| 属性         | 类型      | 默认值       | 说明           |
| ------------ | --------- | ------------ | -------------- |
| icon         | `String`  | `'sparkles'` | 图标名         |
| title        | `String`  | `'暂无内容'` | 主标题         |
| description  | `String`  | `''`         | —              |
| action-text  | `String`  | `''`         | —              |
| compact      | `Boolean` | `false`      | —              |
| custom-style | `String`  | `''`         | 根节点内联样式 |

## 事件（Events）

| 事件名      | 参数       | 说明                   |
| ----------- | ---------- | ---------------------- |
| bind:action | `e.detail` | 组件触发 action 时派发 |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-icon` | 图标区域 |
| `m-class-content` | 主体内容 |

## CSS Variables

| 变量名              | 默认值        | 说明       |
| ------------------- | ------------- | ---------- |
| `--m-empty-padding` | `72rpx 40rpx` | 容器内边距 |
