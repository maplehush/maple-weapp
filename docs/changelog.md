---
title: 更新日志
---

# 更新日志

记录 `maple-weapp` 的组件能力与文档站改进。

## v2.1.0 · 2026-12-21

- 原分页容器更名为 PagingList，新增支持纵向、横向滚动与 WXS 联动指示条的轻量 ScrollList。
- 清理旧 Indexes / IndexesAnchor 组件，统一使用 IndexList。
- 分类入口对齐为 68 套组件（80 个原生组件），补齐 ConfigProvider 独立入口，合并 Avatar / AvatarGroup 演示与 API。
- 统一由 PagingList 承接仅下拉刷新场景，完善 ScrollList 示例的分组标题、圆角卡片与留白。
- 规范子组件文档标题、父子清单顺序及文档站和展台的统计展示。

## v2.0.0 · 2026-12-21

### 主要更新

- 81 个原生组件，覆盖基础、导航、表单、数据展示、反馈与状态占位六大分类。
- 升级主题色板、三层容器、透明填充、微投影和语义样式类，完善深浅色体验。
- 新增统一动效 Token、九种 Transition 过渡和原生动画工具，优化弹层进退场及折叠高度动画。
- 扩展 WXS 手势、表单、列表及导航能力，重建 H5 文档站与组件模拟器。
- 修复 FloatingPanel 默认拖动短杠与热区，补充 PageSheet 页面缩放示例和 Textarea 平台说明。
- 优化响应式宽度、细滚动条、API 表格和 Transition 演示按钮。

### 迁移提示

- Button、Tag 使用 `color × variant`；旧 `theme` 和旧变体别名不再作为这两个组件的 API。
- 自定义主题和样式请使用当前组件文档中的标准 CSS Token 与 External Classes。
- Switch 使用 `value / default-value`；升级前请核对宿主调用。

### 验证

- 类型检查、动效与组件回归测试、组件库构建、文档站构建通过。
- 原生拖拽、iOS 光标及渲染流畅度需在目标微信客户端和真机确认。

## v1.0.0

- 组件库现有 81 个原生组件，覆盖基础、导航、表单、数据展示、反馈与状态占位六大分类，并提供全局主题配置。
- 支持 npm 安装、TypeScript 严格检查、三级 CSS Token、深浅色主题与 Lucide 子集图标。
- 支持 WXS 手势、统一弹层动效、输入焦点与光标色，以及 Navbar / Tabbar / BackTop 联动。
- Web 文档站新增四栏布局、实时主题色板、灵动岛模拟器与 DemoCard 代码卡。
- 新增 Bento 交互首页、组件总览卡片墙和支持中英文检索的 ⌘K / Ctrl+K 搜索。
- 配套组件归入对应分类，复用主演示；旧地址继续兼容。

[查看源码与发布记录](https://github.com/maplehush/maple-weapp/releases)。
