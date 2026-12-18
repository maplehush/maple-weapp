# maple-weapp

纯原生微信小程序 UI 组件库。组件源码在 `src/`，独立展台在 `example/`，构建产物在 `dist/`。

## 开发与展台

```sh
npm ci
npm run build
```

微信开发者工具打开仓库根目录即可预览。构建会把 `dist/` 同步到 `example/miniprogram_npm/maple-weapp/`，展台直接使用这份产物。

- `npm run dev` 监听源码并重新构建。
- `npm run check` 运行类型检查及动效状态机回归测试。
- `npm run test:motion` 单独运行动效状态机与原生动画工具测试。
- `npm run typecheck` 检查组件源码和展台的 TypeScript。
- `npm run build:icons` 按白名单重新生成 Lucide 子集。
- `npm run docs:readme` 补齐组件文档，默认保留已有文件。
- `npm run pack:check` 构建并检查 npm 包清单。

## Web 文档站

文档站位于 `docs/`，依赖独立安装。启动和构建时会从本仓库的 `src/*/README.md` 生成组件页面。

```sh
npm run docs:install
npm run docs:dev
```

访问 [本地文档站](http://localhost:5173/)。修改组件说明后可运行 `npm run docs:sync`。生产构建使用 `npm run docs:build`，使用 `npm run docs:preview` 预览构建结果。

## 宿主接入

安装 `maple-weapp` 后，在微信开发者工具中构建 npm。在页面 JSON 中按需注册组件：

```json
{
  "usingComponents": {
    "m-button": "maple-weapp/button/index"
  }
}
```

如需全局语义主题，在宿主的 `app.wxss` 中引入：

```css
@import "./miniprogram_npm/maple-weapp/styles/tokens.wxss";
```

组件 API 文档见各个 [组件源码目录](./src/)。Lucide 字体的许可见 [第三方声明](./src/icon/LICENSE)。
