# ConfigProvider 全局配置

用于全局注入浅色/深色主题与自定义 CSS 变量，支持穿透 `<root-portal>` 弹层组件。

## 引入

```json
{
  "usingComponents": {
    "m-config-provider": "maple-weapp/config-provider/index",
    "m-switch": "maple-weapp/switch/index",
    "m-button": "maple-weapp/button/index",
    "m-tag": "maple-weapp/tag/index"
  }
}
```

## 代码演示

### 浅色与深色主题

通过 `theme` 属性切换 `light` 与 `dark` 主题。

```xml
<m-switch
  value="{{theme === 'dark'}}"
  bind:change="onThemeChange"
/>
<m-config-provider theme="{{theme}}">
  <view class="demo-card">
    <m-button color="primary">主题按钮</m-button>
  </view>
</m-config-provider>
```

### 自定义品牌色

通过 `theme-vars` 覆写 `--m-primary-color` 等语义变量实现局部或全局换肤。

```xml
<view style="display: flex; gap: 24rpx">
  <view
    style="
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: #1677ff;
    "
    data-color="#1677ff"
    bindtap="onBrandChange"
  />
  <view
    style="
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: #fa541c;
    "
    data-color="#fa541c"
    bindtap="onBrandChange"
  />
  <view
    style="
      width: 48rpx;
      height: 48rpx;
      border-radius: 50%;
      background: #10b981;
    "
    data-color="#10b981"
    bindtap="onBrandChange"
  />
</view>
<m-config-provider theme-vars="{{customVars}}">
  <m-button color="primary">自定义主题色</m-button>
  <m-tag color="primary">主题标签</m-tag>
</m-config-provider>
```

示例页面状态如下。主题开关回调更新 `theme`，品牌色圆点通过 `data-color` 传入选中的色值。

```ts
Page({
  data: { theme: 'light', customVars: { '--m-primary-color': '#1677ff' } },
  onThemeChange(e: WechatMiniprogram.CustomEvent<{ value: boolean }>) {
    this.setData({ theme: e.detail.value ? 'dark' : 'light' });
  },
  onBrandChange(e: WechatMiniprogram.CustomEvent) {
    const color = String(e.currentTarget.dataset.color);
    this.setData({ customVars: { '--m-primary-color': color } });
  },
});
```

## API

### 属性（Props）

| 属性         | 类型     | 默认值    | 说明                        |
| ------------ | -------- | --------- | --------------------------- |
| theme        | `String` | `'light'` | 主题模式：`light` / `dark`  |
| theme-vars   | `Object` | `{}`      | 自定义 CSS 变量对象或声明串 |
| custom-style | `String` | `''`      | 根节点自定义行内样式        |

### 事件（Events）

无自定义事件。

### 插槽与外部样式类

- 插槽：`默认插槽`

外部样式类见 External Classes 表。

### External Classes

| 类名 | 说明 |
| :--- | :--- |
| `m-class` | 根节点 |

### CSS Variables

| 变量名                   | 默认值    | 说明         |
| ------------------------ | --------- | ------------ |
| `--m-bg-page`      | `#f7f7f8` | 页面默认底色 |
| `--m-text-primary` | `#18181b` | 默认主文字色 |

### 组件行为说明

页面级主题容器，统一注入浅色/暗黑模式与三级 CSS Token 变量，支持 100vh 防露白。
