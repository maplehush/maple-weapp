# Link 链接

语义色链接，支持原生小程序路由。

```json
{ "usingComponents": { "m-link": "maple-weapp/link/index" } }
```

```xml
<m-link theme="primary" underline="{{true}}" prefix-icon="link" suffix-icon="external-link" content="查看详情" url="/pages/detail/index" bind:click="onClick" />
```

| 属性 | 默认值 | 说明 |
| --- | --- | --- |
| theme | primary | primary / default / success / warning / danger |
| size | medium | small / medium / large |
| content | 空字符串 | 文案，未传时使用默认插槽 |
| underline | false | 下划线 |
| disabled | false | 禁用时拦截点击事件及跳转 |
| prefix-icon / suffix-icon | 空字符串 | 前后缀图标 |
| url | 空字符串 | 小程序内部页面路径；外部网页请自行使用 web-view |
| open-type | navigate | navigate / redirect / switchTab / reLaunch / navigateBack |
| custom-style | 空字符串 | 根节点内联样式 |

click 事件 detail 为 `{ event, url }`，通过 bind:click 订阅。空 url 时仅派发事件；navigateBack 无需 url。默认插槽提供链接内容。m-class / m-class-icon / m-class-content 分别定制根节点、图标、文案。
