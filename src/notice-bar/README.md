# NoticeBar 通告栏

用于顶部或模块内的系统公告提示，支持四套色阶、前置图标、可关闭或跳转箭头。

## 引入

```json
{
  "usingComponents": {
    "m-notice-bar": "maple-weapp/notice-bar/index"
  }
}
```

## 使用

```xml
<m-notice-bar theme="warning" content="当前处于本地开发模式" closable="{{true}}" />
```

## 属性（Props）

| 属性         | 类型      | 默认值      | 说明                                              |
| ------------ | --------- | ----------- | ------------------------------------------------- |
| content      | `String`  | `''`        | 通告文案                                          |
| theme        | `String`  | `'primary'` | 色阶：`primary` / `warning` / `error` / `default` |
| prefix-icon  | `String`  | `'info'`    | 前置图标名                                        |
| closable     | `Boolean` | `false`     | 是否显示关闭按钮                                  |
| is-link      | `Boolean` | `false`     | 是否显示右侧箭头                                  |
| custom-style | `String`  | `''`        | 根节点内联样式                                    |

## 事件（Events）

| 事件名     | 参数 | 说明               |
| ---------- | ---- | ------------------ |
| bind:click | `-`  | 点击通告栏时触发   |
| bind:close | `-`  | 点击关闭按钮时触发 |

## 插槽与外部样式类

- 插槽：`默认插槽`
- 外部样式类：`m-class`

## CSS Variables

无单独列出的组件变量。
