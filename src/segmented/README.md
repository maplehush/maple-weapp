# Segmented 分段控制器

用于在 2–4 个互斥视图或筛选模式之间进行快速切换，内置平滑胶囊滑块。

## 引入

```json
{
  "usingComponents": {
    "m-segmented": "maple-weapp/segmented/index"
  }
}
```

## 代码演示

### 基础用法

传入 `options` 选项数组，点击平滑切换。

```xml
<m-segmented
  value="{{mode}}"
  inline="{{true}}"
  options="{{options}}"
  bind:change="onChange"
/>
```

### 通栏与禁用

默认通栏显示；`inline` 用于自适应宽度。组件没有整体 `disabled` 属性，示例使用业务遮罩阻止交互。

```xml
<m-segmented
  value="{{mode}}"
  options="{{options}}"
  bind:change="onChange"
/>
<view style="position: relative; opacity: 0.45">
  <m-segmented
    value="day"
    options="{{options}}"
  />
  <view
    style="position: absolute; inset: 0"
    catchtap="noop"
  />
</view>
```

```ts
Page({
  data: { mode: 'day', options: [{label:'日',value:'day'},{label:'周',value:'week'},{label:'月',value:'month'}] },
  onChange(e: WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({mode:e.detail.value}); },
  noop() {},
});
```

## API

### 属性（Props）

| 属性          | 类型                | 默认值  | 说明                        |
| ------------- | ------------------- | ------- | --------------------------- |
| theme | `String` | `'default'` | default 白卡滑块 / primary 主色滑块 |
| options       | `SegmentedOption[]` | `[]`    | 选项数组 `{ value, label }` |
| value         | `String \| null`    | `null`  | 受控选中值 / 默认值         |
| default-value | `String`            | `''`    | 受控选中值 / 默认值         |
| size          | `String`            | `'md'`  | 尺寸：`sm` / `md` / `lg`    |
| inline        | `Boolean`           | `false` | 是否按内容自适应紧凑宽度    |
| custom-style  | `String`            | `''`    | 根节点内联样式              |

### 事件（Events）

| 事件名      | 参数               | 说明           |
| ----------- | ------------------ | -------------- |
| bind:change | `{ value, index }` | 切换选项时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

### CSS Variables

| 变量名                    | 默认值                   | 说明           |
| ------------------------- | ------------------------ | -------------- |
| `--m-segmented-height`    | `60rpx`                  | 控件高度       |
| `--m-segmented-active-bg` | `var(--m-primary-color)` | 滑块激活背景色 |


### 使用说明

带 GPU 弹簧滑块的分段切换器，支持 sm / md / lg 三档尺寸与 inline 紧凑自适应宽度。

### 组件行为说明

轨道改为透明填充，默认滑块采用提亮容器、细描边与微阴影。支持`theme="default | primary"`（默认 `default`），primary 使用主色滑块与反白文字。保留 sm/md/lg、inline、旧 --m-segmented-active-bg 与受控值，支持--m-segmented-thumb-bg 优先覆盖滑块底色。`m-class-active` 作用于选中项。
