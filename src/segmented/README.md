# Segmented 分段控制器

## 阶段 B · 白卡与主色滑块

轨道改为透明填充，默认滑块采用提亮容器、细描边与微阴影。新增 `theme="default | primary"`（默认 `default`），primary 使用主色滑块与反白文字。保留 sm/md/lg、inline、旧 --m-segmented-active-bg 与受控值，新增 --m-segmented-thumb-bg 优先覆盖滑块底色。`m-class-active` 作用于选中项。

```xml
<m-segmented theme="primary" options="{{options}}" />
```

带 GPU 弹簧滑块的分段切换器，支持 sm / md / lg 三档尺寸与 inline 紧凑自适应宽度。

## 引入

```json
{
  "usingComponents": {
    "m-segmented": "maple-weapp/segmented/index"
  }
}
```

## 使用

```xml
<m-segmented options="{{modes}}" value="{{mode}}" size="lg" bind:change="onChange" />
```

## 属性（Props）

| 属性          | 类型                | 默认值  | 说明                        |
| ------------- | ------------------- | ------- | --------------------------- |
| theme | `String` | `'default'` | default 白卡滑块 / primary 主色滑块 |
| options       | `SegmentedOption[]` | `[]`    | 选项数组 `{ value, label }` |
| value         | `String \| null`    | `null`  | 受控选中值 / 默认值         |
| default-value | `String`            | `''`    | 受控选中值 / 默认值         |
| size          | `String`            | `'md'`  | 尺寸：`sm` / `md` / `lg`    |
| inline        | `Boolean`           | `false` | 是否按内容自适应紧凑宽度    |
| custom-style  | `String`            | `''`    | 根节点内联样式              |

## 事件（Events）

| 事件名      | 参数               | 说明           |
| ----------- | ------------------ | -------------- |
| bind:change | `{ value, index }` | 切换选项时触发 |

## 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-active` | 激活项 / 可操作节点 |

## CSS Variables

| 变量名                    | 默认值                   | 说明           |
| ------------------------- | ------------------------ | -------------- |
| `--m-segmented-height`    | `60rpx`                  | 控件高度       |
| `--m-segmented-active-bg` | `var(--m-primary-color)` | 滑块激活背景色 |
