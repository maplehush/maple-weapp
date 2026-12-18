# 主题定制

## 三级 CSS Token

| 层级     | 示例                                           | 用途                                |
| -------- | ---------------------------------------------- | ----------------------------------- |
| 品牌变量 | `--m-primary-color`、`--m-primary-rgb`         | 设置主色和用于透明度计算的 RGB 通道 |
| 语义变量 | `--m-bg-container`、`--m-radius-default` | 统一容器背景和默认圆角              |
| 组件变量 | `--m-button-radius`                            | 单独调整按钮圆角                    |

`--m-primary-rgb` 使用空格分隔的三个数值，例如 `22 119 255`。更换主色时同步更新两个品牌变量，以便激活、禁用等状态也使用新颜色。

## 设置作用范围

在 `app.wxss` 的 `page` 上定义全局变量。要给单个页面或区域设置主题，向 [ConfigProvider](/components/config-provider) 传入 `theme="light"` 或 `theme="dark"`，并用 `theme-vars` 传入变量对象。

在 [主题工坊](/studio/) 可以预览主色、圆角和深浅色，并复制 WXML 或 WXSS 代码。

## 三层表面阶梯

| Token | 浅色 | 深色 | 用途 |
| :--- | :--- | :--- | :--- |
| `--m-bg-page` | `#f5f6f8` | `#111214` | 页面底色 |
| `--m-bg-container` | `#ffffff` | `#1b1c1f` | 卡片与控件 |
| `--m-bg-elevated` | `#ffffff` | `#24262b` | 弹窗、抽屉与浮层 |

浮层使用 `--m-shadow-popup`，卡片使用 `--m-shadow-card`。所有组件直接消费标准 Token。

## 四级透明中性填充

| Token | 浅色（29 33 41） | 深色（255 255 255） | 用途 |
| :--- | :--- | :--- | :--- |
| `--m-fill-color-1` | 4% | 5% | 轻占位、按压底色 |
| `--m-fill-color-2` | 7% | 9% | 搜索框、轨道 |
| `--m-fill-color-3` | 12% | 14% | 强调填充、流光 |
| `--m-fill-color-4` | 18% | 20% | 开关关闭轨道、拖拽条 |

填充使用透明色，可叠加在不同容器上。源码 Token 保存在 `src/styles/theme-vars.scss`，H5 桥接层复用该文件，并将圆角、字号、阴影及模糊长度转换为 px。

## 七组组件预设色板

Tag 使用 `blue / cyan / green / orange / red / purple / magenta`。每组包含 `--m-preset-名称`、`--m-preset-名称-bg`、`--m-preset-名称-border`，深色模式自动使用对应色板。

```xml
<m-tag color="cyan" variant="outlined">青色标签</m-tag>
<m-tag color="purple" variant="filled">浅底紫色</m-tag>
```

## 五套品牌主题（方案 B）

| 主题 | 浅色主色 | 深色主色 |
| :--- | :--- | :--- |
| 默认蓝 | #1677ff | #3c89e8 |
| 炽枫橙 | #fa541c | #ff6b35 |
| 绯樱红 | #e11d48 | #fb7185 |
| 翡翠绿 | #00a870 | #23c38b |
| 星云紫 | #722ed1 | #9254de |

品牌主题控制整体主色，组件预设色用于单个标签的分类表达。自定义主色时同步设置 RGB，并按模式设置 `--m-primary-color-light`、`--m-primary-color-border`、`--m-primary-focus-ring`，避免保留默认蓝的交互效果。

## 形态、光晕与毛玻璃

Button 支持 solid / outlined / dashed / filled / text；Input 和 Textarea 支持 outlined / filled / borderless / underlined，以及 error / warning 校验态。

弹层的 `overlay-blur` 默认 true，可以关闭以对比普通遮罩。模糊强度由 `--m-overlay-blur` 控制；PageSheet 使用原生遮罩，可通过 overlay-style 直接覆盖。语义外部类的实际节点见各组件的 External Classes 表和[语义样式类规范](/guide/semantic-classes)。
