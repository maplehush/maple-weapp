# Icon 图标

基于 Lucide 按需子集化的矢量字体图标，支持自定义尺寸、颜色与旋转动画。

## 引入

```json
{
  "usingComponents": {
    "m-icon": "maple-weapp/icon/index"
  }
}
```

## 代码演示

### 基础用法

通过 `name` 指定图标名称。

```xml
<m-icon name="house" />
<m-icon name="search" />
<m-icon name="heart" />
<m-icon name="settings" />
```

### 尺寸与颜色

通过 `size` 和 `color` 自定义图标大小与颜色，支持 `spin` 旋转动画。

```xml
<m-icon
  name="star"
  size="48rpx"
  color="#1677ff"
/>
<m-icon
  name="sparkles"
  size="48rpx"
  color="#fa541c"
/>
<m-icon
  name="loader-circle"
  size="48rpx"
  spin="{{true}}"
/>
```

当前字体子集使用 `house` 表示首页，橙色示例使用 `sparkles`；可用名称以图标子集清单为准。

## API

### 属性（Props）

| 属性         | 类型               | 默认值     | 说明                                      |
| ------------ | ------------------ | ---------- | ----------------------------------------- |
| name         | `String`           | `''`       | 内置图标名、图片路径或 SVG Data URI       |
| size         | `String \| Number` | `'32rpx'`  | 图标尺寸                                  |
| color        | `String`           | `''`       | 图标颜色（默认继承父级 `color`）          |
| spin         | `Boolean`          | `false`    | 是否开启持续旋转动画                      |
| prefix       | `String`           | `'m-icon'` | 外部自定义字体类名前缀                    |
| mask         | `Boolean`          | `false`    | 图片/SVG 路径模式下开启 CSS mask 随色渲染 |
| custom-style | `String`           | `''`       | 根节点内联样式                            |

### 事件（Events）

| 事件名   | 参数 | 说明           |
| -------- | ---- | -------------- |
| bind:tap | `-`  | 点击图标时触发 |

### 插槽与外部样式类

- 无插槽。

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

### CSS Variables

无单独列出的组件变量。

### 内置分组图标（81 枚）

#### 方向与导航

`chevron-left`、`chevron-right`、`chevron-up`、`chevron-down`、`arrow-left`、`arrow-up`、`arrow-down`、`arrow-up-right`、`arrow-right`、`compass`、`menu`、`external-link`、`log-out`、`link`

#### 反馈与状态

`check`、`circle-check`、`circle-x`、`circle-alert`、`info`、`loader-circle`、`wifi-off`、`bell`、`message-circle`、`circle-help`、`triangle-alert`、`ban`、`shield-check`、`thumbs-up`

#### 编辑与媒体

`search`、`download`、`copy`、`share-2`、`trash-2`、`refresh-cw`、`pencil`、`eye`、`eye-off`、`image`、`play`、`camera`、`upload`、`paperclip`、`list-filter`、`plus`、`minus`、`send`、`qr-code`、`scan-line`

#### 布局与主题

`sliders-horizontal`、`layout-grid`、`rows-2`、`layers`、`sun`、`moon`、`palette`、`settings`、`sparkles`

#### 业务与个人

`x`、`ellipsis`、`heart`、`briefcase`、`clock`、`user`、`globe`、`lock`、`mail`、`calendar`、`star`、`bookmark`、`tag`、`inbox`、`package`、`folder`、`file-text`、`phone`、`map-pin`、`shopping-bag`、`credit-card`、`gift`、`zap`

白名单与分组统一维护于 src/icon/icons.config.json；运行 `npm run build:icons` 同步字体、类型和 ICON_GROUPS。分组必须无重复且完整覆盖白名单，脚本会校验。原生展台与 H5 图标墙使用相同分组，支持查看或复制名称；H5 同时支持搜索。

新增 `house` 首页图标。

### 组件行为说明

基于 Lucide 按需裁剪子集字体，同时支持图片路径、单色 SVG mask 变色与外部字体扩展。
