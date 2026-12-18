# NoticeBar 通告栏

## 阶段 C 升级

新增 info / danger / success 主题，与 warning 一起使用语义浅底和细描边，默认 info。保留 primary（等价 info）、error（等价 danger）和 default。新增 m-class-content / m-class-icon；关闭、点击与链接逻辑保持兼容。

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
| theme | `String` | `'info'` | info / warning / danger / success；兼容 primary / error / default |
| content      | `String`  | `''`        | 通告文案                                          |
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

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-content` | 主体内容 |
| `m-class-icon` | 图标区域 |

## CSS Variables

无单独列出的组件变量。
