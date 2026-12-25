# Button 按钮

用于触发即时操作，支持 `color × variant` 正交组合、多尺寸规格、图标、通栏以及原生开放能力。

## 引入

```json
{
  "usingComponents": {
    "m-button": "maple-weapp/button/index"
  }
}
```

## 代码演示

### 基础类型

通过 `color` 设置按钮语义色，支持 `primary`、`default`、`danger`、`success`、`warning`。

```xml
<m-button color="primary">主按钮</m-button>
<m-button color="default">默认按钮</m-button>
<m-button color="danger">危险按钮</m-button>
```

### 按钮形态

通过 `variant` 设置按钮视觉形态，支持 `solid`（实心）、`outlined`（描边）、`dashed`（虚线）、`filled`（浅底）、`text`（文字）。

```xml
<m-button
  color="primary"
  variant="solid"
>
  实心按钮
</m-button>
<m-button
  color="primary"
  variant="outlined"
>
  描边按钮
</m-button>
<m-button
  color="primary"
  variant="dashed"
>
  虚线按钮
</m-button>
<m-button
  color="primary"
  variant="filled"
>
  浅底按钮
</m-button>
<m-button
  color="primary"
  variant="text"
>
  文字按钮
</m-button>
```

### 尺寸与形状

通过 `size`（`small` / `medium` / `large`）和 `shape`（`rectangle` / `round` / `circle`）控制规格，`block` 可设为通栏按钮。

```xml
<m-button
  color="primary"
  size="small"
>
  小号
</m-button>
<m-button
  color="primary"
  size="medium"
>
  中号
</m-button>
<m-button
  color="primary"
  size="large"
>
  大号
</m-button>
<m-button
  color="primary"
  shape="round"
  block="{{true}}"
>
  通栏胶囊按钮
</m-button>
```

### 禁用与加载状态

设置 `disabled` 禁用按钮；设置 `loading` 展示加载指示器并自动拦截重复点击。

```xml
<m-button
  color="primary"
  disabled="{{true}}"
>
  禁用态
</m-button>
<m-button
  color="primary"
  variant="outlined"
  disabled="{{true}}"
>
  描边禁用
</m-button>
<m-button
  color="primary"
  loading="{{loading}}"
  bind:click="onLoadClick"
>
  {{loading ? '加载中' : '点击加载'}}
</m-button>
```


示例页面初始 `loading=false`，点击后加载 2 秒，期间不接受重复点击：

```ts
Page({
  data: { loading: false },
  _loadingTimer: null as ReturnType<typeof setTimeout> | null,
  onLoadClick() {
    if (this.data.loading) return;
    this.setData({ loading: true });
    this._loadingTimer = setTimeout(() => {
      this._loadingTimer = null;
      this.setData({ loading: false });
    }, 2000);
  },
  onUnload() {
    if (this._loadingTimer !== null) clearTimeout(this._loadingTimer);
  },
});
```

## API

### 属性（Props）

| 属性         | 类型      | 默认值        | 说明                                                |
| ------------ | --------- | ------------- | --------------------------------------------------- |
| color | `String` | `'default'` | default / primary / danger / success / warning |
| variant | `String` | `'solid'` | solid / outlined / dashed / filled / text |
| size         | `String`  | `'medium'`    | 尺寸：`small` / `medium` / `large`                  |
| shape        | `String`  | `'rectangle'` | 形状：`rectangle` / `round` / `circle`              |
| block        | `Boolean` | `false`       | 是否为块级通栏按钮                                  |
| disabled     | `Boolean` | `false`       | 是否禁用                                            |
| loading      | `Boolean` | `false`       | 是否显示加载态                                      |
| icon         | `String`  | `''`          | 前置图标名称                                        |
| open-type    | `String`  | `''`          | 透传微信原生开放能力（如 `share` / `chooseAvatar`） |
| form-type | String | `''` | 原生表单动作：submit / reset |
| lang | String | `'zh_CN'` | 原生开放能力语言 |
| session-from | String | `''` | 客服会话来源 |
| send-message-title | String | `''` | 客服消息标题 |
| send-message-path | String | `''` | 客服消息路径 |
| send-message-img | String | `''` | 客服消息图片 |
| show-message-card | Boolean | false | 显示客服消息卡片 |
| app-parameter | String | `''` | 打开 App 时传递的参数 |
| phone-number-no-quota-toast | Boolean | true | 手机号额度不足时是否展示微信提示 |
| custom-style | `String`  | `''`          | 根节点内联样式                                      |

### 事件（Events）

| 事件名            | 参数     | 说明                                 |
| ----------------- | -------- | ------------------------------------ |
| bind:click        | `detail` | 点击按钮时触发（禁用与加载态不触发） |
| bind:chooseavatar | `detail` | `open-type="chooseAvatar"` 时触发    |

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-icon` | 图标区域 |
| `m-class-content` | 主体内容 |

### CSS Variables

| 变量名                  | 默认值                    | 说明         |
| ----------------------- | ------------------------- | ------------ |
| `--m-button-height`     | `80rpx`                   | 按钮高度     |
| `--m-button-radius`     | `var(--m-radius-default)` | 按钮圆角     |
| `--m-button-primary-bg` | `var(--m-primary-color)`  | 主按钮背景色 |


### 使用说明

仅使用 `color × variant` 正交 API。颜色与形态可独立组合。

### 组件行为说明

原生 disabled 只绑定 disabled。加载中保留当前颜色与形态，通过点击拦截、关闭 open-type 和加载类阻止重复操作。禁用态统一中性灰底灰字；文字按钮保留透明底。
