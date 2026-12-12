# Toast 轻提示

顶部悬浮轻提示，支持 `Toast.info()` / `Toast.success()` / `Toast.error()` 命令式调用，页面卸载自动清理定时器。

## 引入

```json
{
  "usingComponents": {
    "m-toast": "maple-weapp/toast/index"
  }
}
```

## 使用

```xml
<m-toast id="m-toast" />
```

```ts
Toast.success({ message: '已保存至相册' });
```

## 属性（Props）

| 属性         | 类型     | 默认值 | 说明           |
| ------------ | -------- | ------ | -------------- |
| z-index      | `Number` | `1200` | 层级           |
| custom-style | `String` | `''`   | 根节点内联样式 |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 无插槽。
- 外部样式类：`m-class`

## CSS Variables

无单独列出的组件变量。
