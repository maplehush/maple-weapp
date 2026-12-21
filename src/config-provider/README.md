# ConfigProvider 全局配置

页面级主题容器，统一注入浅色/暗黑模式与三级 CSS Token 变量，支持 100vh 防露白。

## 引入

```json
{
  "usingComponents": {
    "m-config-provider": "maple-weapp/config-provider/index"
  }
}
```

## 使用

```xml
<m-config-provider theme="{{theme}}" theme-vars="{{themeVars}}">
  <view>页面主体内容</view>
</m-config-provider>
```

## 属性（Props）

| 属性         | 类型     | 默认值    | 说明                        |
| ------------ | -------- | --------- | --------------------------- |
| theme        | `String` | `'light'` | 主题模式：`light` / `dark`  |
| theme-vars   | `Object` | `{}`      | 自定义 CSS 变量对象或声明串 |
| custom-style | `String` | `''`      | 根节点自定义行内样式        |

## 事件（Events）

无自定义事件。

## 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

## External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

## CSS Variables

| 变量名                   | 默认值    | 说明         |
| ------------------------ | --------- | ------------ |
| `--m-bg-page`      | `#f7f7f8` | 页面默认底色 |
| `--m-text-primary` | `#18181b` | 默认主文字色 |

## 覆写主题变量与弹层主题穿透

```xml
<m-config-provider theme="dark" theme-vars="{{ { '--m-primary-color': '#7c3aed' } }}">
  <m-button>自定义主题色</m-button>
  <m-popup visible="{{visible}}" bind:visible-change="onVisibleChange">
    <view>弹层使用同一份主题与 Token</view>
  </m-popup>
</m-config-provider>
```

`theme-vars` 接受 CSS 变量对象或声明字符串。Popup 等使用 `root-portal` 的组件会从主题上下文同步模式和变量；页面展示时 ConfigProvider 会再次同步。当前上下文是页面级共享状态，多个 Provider 同时存在时以最近一次同步为准。
