# Link 链接

用于页面跳转或轻量文本操作，支持主题色、下划线、前后置图标与禁用状态。

## 引入

```json
{
  "usingComponents": {
    "m-link": "maple-weapp/link/index"
  }
}
```

## 代码演示

### 主题颜色

通过 `theme` 设置链接语义色。

```xml
<m-link
  theme="primary"
  content="主色链接"
/>
<m-link
  theme="default"
  content="默认链接"
/>
<m-link
  theme="danger"
  content="危险链接"
/>
<m-link
  theme="success"
  content="成功链接"
/>
```

### 下划线与图标

通过 `underline` 显示下划线，通过 `prefix-icon` / `suffix-icon` 添加图标。

```xml
<m-link
  theme="primary"
  content="带下划线链接"
  underline="{{true}}"
/>
<m-link
  theme="primary"
  content="查看详情"
  suffix-icon="chevron-right"
/>
```

### 禁用状态

设置 `disabled` 禁止点击。

```xml
<m-link
  theme="primary"
  content="禁用链接"
  disabled="{{true}}"
/>
<m-link
  theme="default"
  content="默认禁用链接"
  disabled="{{true}}"
/>
```

## API

### 属性（Props）

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| theme | String | `"primary"` | primary / default / success / warning / danger |
| size | String | `"medium"` | small / medium / large |
| content | String | `""` | 文案，未传时使用默认插槽 |
| underline | Boolean | `false` | 下划线 |
| disabled | Boolean | `false` | 禁用时拦截点击事件及跳转 |
| prefix-icon | String | `""` | 取值与行为见使用说明 |
| suffix-icon | String | `""` | 取值与行为见使用说明 |
| url | String | `""` | 小程序内部页面路径；外部网页请自行使用 web-view |
| open-type | String | `"navigate"` | navigate / redirect / switchTab / reLaunch / navigateBack |


### 使用说明

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| prefix-icon / suffix-icon | String | 空字符串 | 前后缀图标 |
| custom-style | 任意类型 | 空字符串 | 根节点内联样式 |
click 事件 detail 为 `{ event, url }`，通过 bind:click 订阅。空 url 时仅派发事件；navigateBack 无需 url。默认插槽提供链接内容。m-class / m-class-icon / m-class-content 分别定制根节点、图标、文案。

### 组件行为说明

语义色链接，支持原生小程序路由。
