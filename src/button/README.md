# Button 按钮

正交四维设计（theme / variant / size / shape）的通用按钮，兼容微信原生 open-type 能力。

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
<m-button theme="primary" shape="round" block="{{true}}" bind:click="onTap">主按钮</m-button>
<m-button theme="danger" variant="outline" loading="{{loading}}">删除</m-button>
```

## 属性（Props）

| 属性         | 类型      | 默认值        | 说明                                                |
| ------------ | --------- | ------------- | --------------------------------------------------- |
| theme        | `String`  | `'default'`   | 主题：`default` / `primary` / `danger`              |
| variant      | `String`  | `'base'`      | 变体：`base` / `outline` / `text`                   |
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
- 外部样式类：`m-class`、`m-class-icon`、`m-class-content`

## CSS Variables

| 变量名                  | 默认值                    | 说明         |
| ----------------------- | ------------------------- | ------------ |
| `--m-button-height`     | `80rpx`                   | 按钮高度     |
| `--m-button-radius`     | `var(--m-radius-default)` | 按钮圆角     |
| `--m-button-primary-bg` | `var(--m-primary-color)`  | 主按钮背景色 |
