# 快速上手

## 1. 安装并构建 npm

在小程序的 `package.json` 所在目录安装组件库。

```sh
npm install maple-weapp
```

打开微信开发者工具，选择「工具 → 构建 npm」，确认小程序源码根目录下生成了 `miniprogram_npm/maple-weapp/`。

## 2. 引入主题变量并注册组件

如需全局主题变量，在 `app.wxss` 顶部引入。

```css
@import './miniprogram_npm/maple-weapp/styles/tokens.wxss';
```

在页面的 `index.json` 中注册示例用到的组件。也可以在 `app.json` 中全局注册，并启用 `"lazyCodeLoading": "requiredComponents"`。

```json
{
  "usingComponents": {
    "m-config-provider": "maple-weapp/config-provider/index",
    "m-button": "maple-weapp/button/index",
    "m-toast": "maple-weapp/toast/index"
  }
}
```

## 3. 在页面中使用

```html
<m-config-provider theme="light">
  <m-button theme="primary" shape="round" bind:click="onTap">立即体验 maple-weapp</m-button>
  <m-toast id="m-toast" />
</m-config-provider>
```

```ts
import { Toast } from 'maple-weapp';

Page({
  onTap() {
    Toast.success({ context: this, message: '接入成功' });
  },
});
```

继续查看 [主题定制](/guide/theming) 或 [组件总览](/components/)。
