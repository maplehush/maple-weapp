# Search 搜索框

## 阶段 B · 新增双形态与聚焦光晕

新增 `variant="filled | outlined"`，默认 `filled`；支持 `bind:focus`、`bind:blur`，聚焦时显示提亮容器、主色细描边与柔和光晕。保留 shape、受控值、clear、search、action-click、cancel。

```xml
<m-search variant="outlined" shape="square" placeholder="搜索" />
```


外部样式类见 External Classes 表。

用于关键词检索的搜索输入栏，支持胶囊/方形圆角、一键清除与右侧动作区。

## 引入

```json
{
  "usingComponents": {
    "m-search": "maple-weapp/search/index"
  }
}
```

## 使用

```xml
<m-search value="{{keyword}}" placeholder="搜索..." action="搜索" bind:change="onChange" bind:search="onSearch" />
```

## 属性（Props）

| 属性          | 类型             | 默认值         | 说明                       |
| ------------- | ---------------- | -------------- | -------------------------- |
| variant | `String` | `'filled'` | filled / outlined |
| value         | `String \| null` | `null`         | 受控值 / 非受控默认值      |
| default-value | `String`         | `''`           | 受控值 / 非受控默认值      |
| placeholder   | `String`         | `'搜索关键词'` | 占位文案                   |
| shape         | `String`         | `'round'`      | 形状：`round` / `square`   |
| action        | `String`         | `''`           | 右侧动作文案（传空则隐藏） |
| focus         | `Boolean`        | `false`        | 是否自动聚焦               |
| disabled      | `Boolean`        | `false`        | 是否禁用                   |
| clearable     | `Boolean`        | `true`         | 是否显示清除按钮           |
| custom-style  | `String`         | `''`           | 根节点内联样式             |

## 事件（Events）

| 事件名            | 参数        | 说明                   |
| ----------------- | ----------- | ---------------------- |
| bind:change       | `{ value }` | 输入内容变化时触发     |
| bind:search       | `{ value }` | 确认搜索时触发         |
| bind:action-click | `{ value }` | 点击右侧动作按钮时触发 |
| bind:clear        | —           | 清空输入时触发         |
| bind:cancel       | `{ value }` | 右侧按钮为“取消”时触发 |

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

| 变量名              | 默认值                                 | 说明       |
| ------------------- | -------------------------------------- | ---------- |
| `--m-search-height` | `72rpx`                                | 搜索框高度 |
| `--m-search-bg`     | `var(--m-bg-subtle)` | 搜索框底色 |
