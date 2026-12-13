# 主题定制

## 三级 CSS Token

| 层级     | 示例                                           | 用途                                |
| -------- | ---------------------------------------------- | ----------------------------------- |
| 品牌变量 | `--m-primary-color`、`--m-primary-rgb`         | 设置主色和用于透明度计算的 RGB 通道 |
| 语义变量 | `--m-bg-color-container`、`--m-radius-default` | 统一容器背景和默认圆角              |
| 组件变量 | `--m-button-radius`                            | 单独调整按钮圆角                    |

`--m-primary-rgb` 使用空格分隔的三个数值，例如 `37 99 235`。更换主色时同步更新两个品牌变量，以便激活、禁用等状态也使用新颜色。

## 设置作用范围

在 `app.wxss` 的 `page` 上定义全局变量。要给单个页面或区域设置主题，向 [ConfigProvider](/components/config-provider) 传入 `theme="light"` 或 `theme="dark"`，并用 `theme-vars` 传入变量对象。

在 [主题工坊](/studio/) 可以预览主色、圆角和深浅色，并复制 WXML 或 WXSS 代码。
