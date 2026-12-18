# BackTop 回到顶部

## 阶段 B · 提亮圆钮与主色主题

默认背景使用提亮容器、细描边与轻投影，按压缩放至 0.92。新增 `theme="primary"` 主色圆钮，保留旧 round / half-round。新增 `m-class-icon` 作用于图标，继续支持原有背景和文字变量。

```xml
<m-back-top theme="primary" text="返回顶部" />
```

页面滚动回顶部；不控制 scroll-view 的内部滚动。

## 引入

```json
{ "usingComponents": { "m-back-top": "maple-weapp/back-top/index" } }
```

## 代码演示

```xml
<m-back-top />
```

## API

### Props

| 属性         | 类型    | 默认值         | 说明                               |
| ------------ | ------- | -------------- | ---------------------------------- |
| theme | `String` | `'round'` | round / half-round / primary |
| visible      | Boolean | `true`         | 外部控制显示；隐私授权请求也会打开 |
| text         | String  | `''`           | 按钮文本                           |
| icon         | String  | `'chevron-up'` | 图标名称                           |
| fixed        | Boolean | `true`         | 固定在页面右下角                   |
| bottom       | String  | `'140rpx'`     | 底部距离，需带单位                 |
| right        | String  | `'32rpx'`      | 右侧距离，需带单位                 |
| duration     | Number  | `300`          | 滚动动画毫秒数                     |
| z-index      | Number  | `90`           | 层级                               |
| custom-style | String  | `""`           | 根节点内联样式                     |

### Events

`to-top`：发起页面回顶时触发。

### Slots

无。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |
| `m-class-icon` | 图标区域 |

## CSS Variables

- `--m-back-top-bg`：见 index.scss 中的语义 token 回退值。
- `--m-back-top-color`：见 index.scss 中的语义 token 回退值。
- `--m-back-top-size`：见 index.scss 中的语义 token 回退值。
