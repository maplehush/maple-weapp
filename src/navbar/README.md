# Navbar 导航栏

## 阶段 B · 统一毛玻璃与语义类

glass 形态采用 `--m-bg-glass`、24rpx 模糊及 160% 饱和度，返回按钮按压采用二级透明填充。新增 `m-class-header` 标题区、`m-class-icon` 返回图标。

自适应状态栏与微信胶囊避让的自定义顶栏，支持整屏真居中标题、副标题、毛玻璃与暗底预览态。

## 引入

```json
{
  "usingComponents": {
    "m-navbar": "maple-weapp/navbar/index"
  }
}
```

## 使用

```xml
<m-navbar title="全馆搜索" title-align="center" show-back="{{true}}" />
<m-navbar title="枫叶收藏馆" subtitle="视觉画廊" title-align="left" />
```

## 属性（Props）

| 属性         | 类型      | 默认值     | 说明                                                          |
| ------------ | --------- | ---------- | ------------------------------------------------------------- |
| subtitle     | `String`  | `''`       | 副标题（适合左对齐主 Tab）                                    |
| title-align  | `String`  | `'center'` | 标题对齐：`center`（100% 整屏真居中）/ `left`                 |
| variant      | `String`  | `'glass'`  | 外观：`glass` / `solid` / `overlay`（暗底预览，返回键带圆托） |
| title        | `String`  | `''`       | 主标题                                                        |
| show-back    | `Boolean` | `false`    | 是否显示左侧返回按钮                                          |
| fixed        | `Boolean` | `true`     | 是否固定在顶部                                                |
| placeholder  | `Boolean` | `true`     | 是否生成等高占位块                                            |
| glass        | `Boolean` | `true`     | 是否开启毛玻璃背景                                            |
| bordered     | `Boolean` | `true`     | 是否显示底部分割线                                            |
| z-index      | `Number`  | `50`       | 层级                                                          |
| custom-style | `String`  | `''`       | 根节点内联样式                                                |

## 事件（Events）

| 事件名             | 参数                 | 说明                         |
| ------------------ | -------------------- | ---------------------------- |
| bind:back          | `-`                  | 点击返回按钮时触发           |
| bind:height-change | `{ height: number }` | 测量完成返回顶栏总高度（px） |

## 插槽与外部样式类

- 插槽：`left`、`title`、`right`、`bottom`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-icon` | 图标区域 |

## CSS Variables

| 变量名                | 默认值                        | 说明         |
| --------------------- | ----------------------------- | ------------ |
| `--m-navbar-bg`       | `var(--m-bg-container)` | 背景色       |
| `--m-navbar-glass-bg` | `var(--m-bg-glass)`     | 毛玻璃背景色 |
