# Cell 单元格

用于列表项信息展示与页面跳转入口，可配合 `<m-cell-group>` 实现卡片分组。

## 引入

```json
{
  "usingComponents": {
    "m-cell": "maple-weapp/cell/index",
    "m-cell-group": "maple-weapp/cell-group/index",
    "m-switch": "maple-weapp/switch/index"
  }
}
```

## 代码演示

### 基础与箭头跳转

通过 `title`、`value`、`description` 展示信息，`is-link` 开启右侧箭头。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="单元格"
    value="内容"
  />
  <m-cell
    title="带说明与箭头"
    description="辅助说明文案"
    is-link="{{true}}"
    bind:click="onCellClick"
  />
</m-cell-group>
```

### 左侧图标与自定义插槽

通过 `icon` 配置前置图标，或使用默认插槽放置开关等控件。

```xml
<m-cell-group inset="{{true}}">
  <m-cell
    title="账号安全"
    icon="shield-check"
    is-link="{{true}}"
  />
  <m-cell title="消息提醒">
    <m-switch
      value="{{notifications}}"
      bind:change="onNotificationChange"
    />
  </m-cell>
</m-cell-group>
```

```ts
Page({
  data: { notifications: true },
  onCellClick() {
    wx.showToast({ title: '点击带说明与箭头', icon: 'none' });
  },
  onNotificationChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ notifications: e.detail.value });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型      | 默认值  | 说明                 |
| ------------ | --------- | ------- | -------------------- |
| title        | `String`  | `''`    | 左侧主标题           |
| description  | `String`  | `''`    | —                    |
| value        | `String`  | `''`    | 右侧辅助内容         |
| icon         | `String`  | `''`    | 左侧图标名           |
| is-link      | `Boolean` | `false` | 是否展示右侧跳转箭头 |
| custom-style | `String`  | `''`    | 根节点内联样式       |

### 事件（Events）

| 事件名     | 参数 | 说明             |
| ---------- | ---- | ---------------- |
| bind:click | `-`  | 点击单元格时触发 |

### 插槽与外部样式类

- 插槽：`icon`、`title`、`description`、`value`、`默认插槽`、`right`、`arrow`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-header` | 头部 / 标签 / 标题区域 |
| `m-class-content` | 主体内容 |
| `m-class-icon` | 图标区域 |

### CSS Variables

| 变量名        | 默认值                        | 说明         |
| ------------- | ----------------------------- | ------------ |
| `--m-cell-bg` | `var(--m-bg-container)` | 单元格背景色 |


### 使用说明

列表项与设置项基础载体，可配合 `<m-cell-group>` 组成圆角分组卡片。

### 组件行为说明

容器底色、0.5px 分割线与一级透明按压反馈统一消费全局变量；保留原有组件级覆盖变量。支持`m-class-header`（标题）、`m-class-content`（主体）、`m-class-icon`（内置图标），保留 m-class-header / m-class-content / m-class-content。
