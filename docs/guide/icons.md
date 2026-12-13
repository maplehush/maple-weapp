# 图标体系

[`m-icon`](/components/icon) 支持三种图标来源。

| 来源             | 用法                                                             |
| ---------------- | ---------------------------------------------------------------- |
| 内置 Lucide 子集 | 使用 `name="search"` 等内置名称，按需设置 `size` 和 `color`      |
| 图片             | 向 `name` 传入图片地址。单色 SVG 可配合 `mask` 使用 `color` 上色 |
| 外部字体         | 在宿主引入字体和字形样式，用 `prefix` 对齐外部图标类名前缀       |

## 更新内置子集

在组件库源码仓库中，更新 `src/icon/icons.config.json` 的图标白名单，再运行以下命令重新生成字体和类型。

```sh
npm run build:icons
npm run build
```
