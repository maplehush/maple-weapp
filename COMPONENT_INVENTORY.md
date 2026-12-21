# src 组件数量与父子组件合并统计

统计日期：2026-12-21。统计对象：当前本地 `develop` 工作区（包含尚未提交的 PagingList / ScrollList 调整）。

## 统计结论

| 统计口径 | 数量 | 说明 |
| --- | ---: | --- |
| 实际组件数量 | 80 个 | 每个 `index.json` 声明 `component: true` 的组件目录分别计数 |
| 父子及配套组件合并 | 68 套 | 11 组显式父子关系，加 1 组 CellGroup / Cell 插槽配套关系，每组计 1 套 |
| 仅合并显式 relations 父子关系 | 69 套 | 严格按源码声明的 11 组关系合并，不合并 CellGroup / Cell |

建议对外使用：**80 个原生组件，按父子及配套组件合并后为 68 套。**

## 统计规则

1. 扫描 `src/` 下全部 `index.json`，仅计入 `component: true` 的组件。本次全部位于 `src/` 的一级组件目录。
2. `src/common/`、`src/styles/` 是公共逻辑和样式目录，不计为组件；`src/index.ts` 等文件也不计入。
3. ConfigProvider 是实际组件，计入总数和合并后的数量。
4. 同一套内的父组件、子组件分别算实际组件，合并统计时共同算一套。一个组件只计入一套。
5. `usingComponents` 中的内部依赖不代表配套父子关系；例如 Dialog 使用 Popup、PagingList 使用 Empty，不因此合并。
6. Tabs 的面板由组件内部渲染，当前没有独立的 TabPanel 组件目录，不额外计数。

## 合并的 12 套组件

其中前 11 套有显式 `relations` 声明；最后一套使用默认插槽组合，属于配套组件。

| 序号 | 父组件 | 子组件 | 关系依据 | 实际数量 | 合并数量 |
| ---: | --- | --- | --- | ---: | ---: |
| 1 | `avatar-group` | `avatar` | [`relations`](src/avatar-group/index.ts) | 2 | 1 |
| 2 | `checkbox-group` | `checkbox` | [`relations`](src/checkbox-group/index.ts) | 2 | 1 |
| 3 | `collapse` | `collapse-item` | [`relations`](src/collapse/index.ts) | 2 | 1 |
| 4 | `dropdown-menu` | `dropdown-item` | [`relations`](src/dropdown-menu/index.ts) | 2 | 1 |
| 5 | `form` | `form-item` | [`relations`](src/form/index.ts) | 2 | 1 |
| 6 | `grid` | `grid-item` | [`relations`](src/grid/index.ts) | 2 | 1 |
| 7 | `radio-group` | `radio` | [`relations`](src/radio-group/index.ts) | 2 | 1 |
| 8 | `row` | `col` | [`relations`](src/row/index.ts) | 2 | 1 |
| 9 | `side-bar` | `side-bar-item` | [`relations`](src/side-bar/index.ts) | 2 | 1 |
| 10 | `steps` | `step-item` | [`relations`](src/steps/index.ts) | 2 | 1 |
| 11 | `tabbar` | `tabbar-item` | [`relations`](src/tabbar/index.ts) | 2 | 1 |
| 12 | `cell-group` | `cell` | [README 中的嵌套用法](src/cell-group/README.md) | 2 | 1 |

计算：**80 − 11 − 1 = 68 套**。其中 24 个组件合并成 12 套，其余 56 个组件各算一套，即 **12 + 56 = 68**。

## 容易混淆的计数

- **Avatar 与 AvatarGroup 应合并**：源码声明了明确的父子关联，即使文档导航分别提供入口，也只算一套头像组件。
- **PagingList 与新版 ScrollList 分别计数**：前者负责刷新、分页和状态管理，后者是轻量滚动容器。
- **Indexes / IndexesAnchor 不计入**：这两个旧目录已删除，当前使用 IndexList。
- 当前分类目录有 **68 个主入口**，已按父子及配套组件合并口径对齐，包含全局配置。

## 分类入口对齐结果

小程序展台与文档站统一为 **68 个主入口 = 68 套组件（80 个原生组件）**。

- 全局配置保留独立入口，AvatarGroup 并入 Avatar，其他父子及配套组件保留参考文档。
- 仅下拉刷新场景由 PagingList 的 `refreshable=true`、`loadable=false` 承接，不再维护额外的独立刷新容器。
- 分类数量：基础 9 + 表单 17 + 数据展示 14 + 导航 11 + 反馈 14 + 状态占位 3 = **68**。

## 合并后的 68 套完整清单

“实际数量”列相加为 80；每行按一套计，共 68 行。组件名称优先使用目录中 README 的标题。

| 序号 | 组件套名 | 包含的源码组件 | 实际数量 |
| ---: | --- | --- | ---: |
| 1 | ActionSheet 动作面板 | [`action-sheet`](src/action-sheet/index.json) | 1 |
| 2 | Album 相册 | [`album`](src/album/index.json) | 1 |
| 3 | AvatarGroup 头像组 / Avatar 头像 | [`avatar-group`](src/avatar-group/index.json)、[`avatar`](src/avatar/index.json) | 2 |
| 4 | BackTop 回到顶部 | [`back-top`](src/back-top/index.json) | 1 |
| 5 | Badge 徽标 | [`badge`](src/badge/index.json) | 1 |
| 6 | Button 按钮 | [`button`](src/button/index.json) | 1 |
| 7 | Calendar 日历 | [`calendar`](src/calendar/index.json) | 1 |
| 8 | Cascader 级联选择器 | [`cascader`](src/cascader/index.json) | 1 |
| 9 | CellGroup 单元格组 / Cell 单元格 | [`cell-group`](src/cell-group/index.json)、[`cell`](src/cell/index.json) | 2 |
| 10 | CheckboxGroup 复选框组 / Checkbox 复选框 | [`checkbox-group`](src/checkbox-group/index.json)、[`checkbox`](src/checkbox/index.json) | 2 |
| 11 | CodeInput 验证码输入 | [`code-input`](src/code-input/index.json) | 1 |
| 12 | Layout 布局（Row 栅格行 / Col 栅格列） | [`row`](src/row/index.json)、[`col`](src/col/index.json) | 2 |
| 13 | Collapse 折叠面板 / CollapseItem 折叠项 | [`collapse`](src/collapse/index.json)、[`collapse-item`](src/collapse-item/index.json) | 2 |
| 14 | ConfigProvider 全局主题配置 | [`config-provider`](src/config-provider/index.json) | 1 |
| 15 | CountDown 倒计时 | [`count-down`](src/count-down/index.json) | 1 |
| 16 | DateTimePicker 时间选择器 | [`date-time-picker`](src/date-time-picker/index.json) | 1 |
| 17 | Dialog 确认框 | [`dialog`](src/dialog/index.json) | 1 |
| 18 | Divider 分割线 | [`divider`](src/divider/index.json) | 1 |
| 19 | DropdownMenu 下拉菜单 / DropdownItem 下拉菜单项 | [`dropdown-menu`](src/dropdown-menu/index.json)、[`dropdown-item`](src/dropdown-item/index.json) | 2 |
| 20 | Empty 空状态 | [`empty`](src/empty/index.json) | 1 |
| 21 | Fab 悬浮按钮 | [`fab`](src/fab/index.json) | 1 |
| 22 | FloatingPanel 浮动吸附面板 | [`floating-panel`](src/floating-panel/index.json) | 1 |
| 23 | Form 表单 / FormItem 表单项 | [`form`](src/form/index.json)、[`form-item`](src/form-item/index.json) | 2 |
| 24 | Grid 宫格 / GridItem 宫格子项 | [`grid`](src/grid/index.json)、[`grid-item`](src/grid-item/index.json) | 2 |
| 25 | Icon 图标 | [`icon`](src/icon/index.json) | 1 |
| 26 | Image 图片 | [`image`](src/image/index.json) | 1 |
| 27 | IndexList 索引列表 | [`index-list`](src/index-list/index.json) | 1 |
| 28 | Input 输入框 | [`input`](src/input/index.json) | 1 |
| 29 | Keyboard 键盘 | [`keyboard`](src/keyboard/index.json) | 1 |
| 30 | Link 链接 | [`link`](src/link/index.json) | 1 |
| 31 | LoadMore 加载更多 | [`load-more`](src/load-more/index.json) | 1 |
| 32 | Loading 加载指示器 | [`loading`](src/loading/index.json) | 1 |
| 33 | Navbar 导航栏 | [`navbar`](src/navbar/index.json) | 1 |
| 34 | NoticeBar 通告栏 | [`notice-bar`](src/notice-bar/index.json) | 1 |
| 35 | Notify 消息通知 | [`notify`](src/notify/index.json) | 1 |
| 36 | Overlay 遮罩层 | [`overlay`](src/overlay/index.json) | 1 |
| 37 | PageSheet 原生层叠页抽屉 | [`page-sheet`](src/page-sheet/index.json) | 1 |
| 38 | PagingList 分页列表 | [`paging-list`](src/paging-list/index.json) | 1 |
| 39 | Picker 选择器 | [`picker`](src/picker/index.json) | 1 |
| 40 | Popover 弹出气泡 | [`popover`](src/popover/index.json) | 1 |
| 41 | Popup 弹出层 | [`popup`](src/popup/index.json) | 1 |
| 42 | PrivacyPopup 隐私授权 | [`privacy-popup`](src/privacy-popup/index.json) | 1 |
| 43 | Progress 进度条 | [`progress`](src/progress/index.json) | 1 |
| 44 | RadioGroup 单选框组 / Radio 单选框 | [`radio-group`](src/radio-group/index.json)、[`radio`](src/radio/index.json) | 2 |
| 45 | Rate 评分 | [`rate`](src/rate/index.json) | 1 |
| 46 | Result 结果页 | [`result`](src/result/index.json) | 1 |
| 47 | ScrollList 滚动列表 | [`scroll-list`](src/scroll-list/index.json) | 1 |
| 48 | Search 搜索框 | [`search`](src/search/index.json) | 1 |
| 49 | Segmented 分段控制器 | [`segmented`](src/segmented/index.json) | 1 |
| 50 | ShareSheet 分享面板 | [`share-sheet`](src/share-sheet/index.json) | 1 |
| 51 | SideBar 侧边栏 / SideBarItem 侧边栏项 | [`side-bar`](src/side-bar/index.json)、[`side-bar-item`](src/side-bar-item/index.json) | 2 |
| 52 | Skeleton 骨架屏 | [`skeleton`](src/skeleton/index.json) | 1 |
| 53 | Slider 滑动选择器 | [`slider`](src/slider/index.json) | 1 |
| 54 | Steps 步骤条 / StepItem 步骤项 | [`steps`](src/steps/index.json)、[`step-item`](src/step-item/index.json) | 2 |
| 55 | Stepper 步进器 | [`stepper`](src/stepper/index.json) | 1 |
| 56 | Sticky 吸顶容器 | [`sticky`](src/sticky/index.json) | 1 |
| 57 | SwipeCell 滑动操作 | [`swipe-cell`](src/swipe-cell/index.json) | 1 |
| 58 | Swiper 轮播图 | [`swiper`](src/swiper/index.json) | 1 |
| 59 | Switch 开关 | [`switch`](src/switch/index.json) | 1 |
| 60 | Tabbar 底部导航栏 / TabbarItem 底栏项 | [`tabbar`](src/tabbar/index.json)、[`tabbar-item`](src/tabbar-item/index.json) | 2 |
| 61 | Tabs 标签页 | [`tabs`](src/tabs/index.json) | 1 |
| 62 | Tag 标签 | [`tag`](src/tag/index.json) | 1 |
| 63 | Text 文本 | [`text`](src/text/index.json) | 1 |
| 64 | Textarea 多行文本 | [`textarea`](src/textarea/index.json) | 1 |
| 65 | Toast 轻提示 | [`toast`](src/toast/index.json) | 1 |
| 66 | Transition 过渡动画 | [`transition`](src/transition/index.json) | 1 |
| 67 | Upload 上传 | [`upload`](src/upload/index.json) | 1 |
| 68 | Watermark 水印 | [`watermark`](src/watermark/index.json) | 1 |


## 核对来源

- 实际目录：`src/*/index.json` 与各组件 `README.md`。
- 显式父子关系：上表 11 组组件的 `index.ts` 中的 `relations` 声明。
- 插槽配套关系：`src/cell-group/README.md` 中 CellGroup 包含 Cell 的用法。
- 导航口径对照：`docs/scripts/component-catalog.mjs`；该文件的演示映射未直接作为父子合并依据。

本报告只统计当前源码，不包含构建产物 `dist/`、示例安装目录 `example/miniprogram_npm/`、H5 演示文件和已删除的历史组件。
