# Toast 轻提示

## 阶段 C 升级

浮层使用全局毛玻璃、细描边与浮层微投影，状态徽章消费语义浅底变量。新增 `m-class-content`（正文）、`m-class-icon`（图标），保留原函数调用、主题订阅和定时关闭逻辑。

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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |
| `m-class-icon` | 图标区域 |

## CSS Variables

无单独列出的组件变量。
