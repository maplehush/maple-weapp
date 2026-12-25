# Search 搜索框

用于关键词检索输入，支持圆角/胶囊形状、右侧操作按钮与清除交互。

## 引入

```json
{
  "usingComponents": {
    "m-search": "maple-weapp/search/index"
  }
}
```

## 代码演示

### 基础搜索

支持实时输入回调与键盘确认搜索。

```xml
<m-search
  value="{{keyword}}"
  shape="square"
  placeholder="搜索组件或文档"
  bind:change="onChange"
  bind:search="onSubmit"
/>
```

### 胶囊形状与右侧操作

设置 `shape="round"` 呈胶囊外观，通过 `action` 显示右侧取消或搜索按钮。

```xml
<m-search
  value="{{roundKeyword}}"
  shape="round"
  bind:change="onRoundChange"
  action="取消"
  placeholder="请输入关键词"
  bind:action-click="onCancel"
/>
```

```ts
Page({
  data: { keyword:'',roundKeyword:'' },
  onChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({keyword:e.detail.value}); },
  onRoundChange(e:WechatMiniprogram.CustomEvent<{value:string}>) { this.setData({roundKeyword:e.detail.value}); },
  onSubmit(e:WechatMiniprogram.CustomEvent<{value:string}>) { wx.showToast({title:'搜索：'+(e.detail.value||'全部组件'),icon:'none'}); },
  onCancel() { this.setData({roundKeyword:''}); },
});
```

## API

### 属性（Props）

| 属性          | 类型             | 默认值         | 说明                       |
| ------------- | ---------------- | -------------- | -------------------------- |
| variant       | `String`         | `'filled'`     | filled / outlined          |
| value         | `String \| null` | `null`         | 受控值 / 非受控默认值      |
| default-value | `String`         | `''`           | 受控值 / 非受控默认值      |
| placeholder   | `String`         | `'搜索关键词'` | 占位文案                   |
| shape         | `String`         | `'round'`      | 形状：`round` / `square`   |
| action        | `String`         | `''`           | 右侧动作文案（传空则隐藏） |
| focus         | `Boolean`        | `false`        | 是否自动聚焦               |
| disabled      | `Boolean`        | `false`        | 是否禁用                   |
| clearable     | `Boolean`        | `true`         | 是否显示清除按钮           |
| custom-style  | `String`         | `''`           | 根节点内联样式             |

### 事件（Events）

| 事件名            | 参数        | 说明                   |
| ----------------- | ----------- | ---------------------- |
| bind:change       | `{ value }` | 输入内容变化时触发     |
| bind:search       | `{ value }` | 确认搜索时触发         |
| bind:action-click | `{ value }` | 点击右侧动作按钮时触发 |
| bind:clear        | —           | 清空输入时触发         |
| bind:cancel       | `{ value }` | 右侧按钮为“取消”时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名              | 说明     |
| :---------------- | :------- |
| `m-class`         | 根节点   |
| `m-class-content` | 主体内容 |
| `m-class-icon`    | 图标区域 |

### CSS Variables

| 变量名              | 默认值               | 说明       |
| ------------------- | -------------------- | ---------- |
| `--m-search-height` | `72rpx`              | 搜索框高度 |
| `--m-search-bg`     | `var(--m-bg-subtle)` | 搜索框底色 |

### 光标颜色

原生光标默认跟随主题上下文，浅色使用 `#1D2129`，深色使用 `#F2F3F5`。可用 `cursor-color` 传入原生支持的实际颜色值。

### 动作触发方式

| 属性           | 类型          | 默认值 | 说明                                 |
| -------------- | ------------- | ------ | ------------------------------------ |
| action-trigger | String        | input  | input / focus / always / never       |
| action-text    | String / null | null   | 动作文案，未传时使用现有 action 属性 |

input 在有输入内容时显示动作；focus 在聚焦或有内容时显示；always 常驻；never 隐藏。动作区与搜索框通过宽度、间距、透明度和位移协同过渡。清空动作由宿主在 cancel 事件中更新受控 value。聚焦光晕为 4rpx，禁用态消费统一禁用 Token。

### 键盘与聚焦事件

`bind:keyboardheightchange` 原样传出原生 detail（height、duration）。视觉聚焦共用 800ms 兜底与键盘接管逻辑；功能操作区拦截冒泡，避免误触发外层聚焦高亮。


### 使用说明

外部样式类见 External Classes 表。

用于关键词检索的搜索输入栏，支持胶囊/方形圆角、一键清除与右侧动作区。

### 组件行为说明

支持`variant="filled | outlined"`，默认 `filled`；支持 `bind:focus`、`bind:blur`，聚焦时显示提亮容器、主色细描边与柔和光晕。保留 shape、受控值、clear、search、action-click、cancel。
