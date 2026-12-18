# Button 按钮

## Batch 1 状态修复

原生 disabled 只绑定 disabled。加载中保留当前颜色与形态，通过点击拦截、关闭 open-type 和加载类阻止重复操作。禁用态统一中性灰底灰字；文字按钮保留透明底。

仅使用 `color × variant` 正交 API。颜色与形态可独立组合。

## 引入

```json
{
  "usingComponents": {
    "m-button": "maple-weapp/button/index"
  }
}
```

## 使用

```xml
<m-button color="primary" shape="round" block="{{true}}" bind:click="onTap">主按钮</m-button>
<m-button color="danger" variant="outlined" loading="{{loading}}">删除</m-button>
```

## 属性（Props）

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
| custom-style | `String`  | `''`          | 根节点内联样式                                      |

## 事件（Events）

| 事件名            | 参数     | 说明                                 |
| ----------------- | -------- | ------------------------------------ |
| bind:click        | `detail` | 点击按钮时触发（禁用与加载态不触发） |
| bind:chooseavatar | `detail` | `open-type="chooseAvatar"` 时触发    |

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-icon` | 图标区域 |
| `m-class-content` | 主体内容 |

## CSS Variables

| 变量名                  | 默认值                    | 说明         |
| ----------------------- | ------------------------- | ------------ |
| `--m-button-height`     | `80rpx`                   | 按钮高度     |
| `--m-button-radius`     | `var(--m-radius-default)` | 按钮圆角     |
| `--m-button-primary-bg` | `var(--m-primary-color)`  | 主按钮背景色 |
