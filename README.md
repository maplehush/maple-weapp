<p align="center">
  <img src="./docs/public/logo.svg" width="80" height="80" alt="Maple Weapp" />
</p>

# maple-weapp

纯原生微信小程序 UI 组件库，提供 **68 套组件（80 个原生组件）**。组件源码在 `src/`，独立展台在 `example/`，构建产物在 `dist/`。

[在线组件文档](https://static.maplehush.cn/ui/weapp/)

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

访问 [本地文档站](http://localhost:5173/)。修改组件说明后可运行 `npm run docs:sync`。生产构建使用 `npm run docs:build`，产物输出到 `docs/dist/`，使用 `npm run docs:preview` 预览构建结果；部署时上传 `docs/dist/` 的内容。

首页采用 Bento 交互卡片，组件总览为 `/components/overview`，日志为 `/changelog`；`/components/` 与 `/guide/changelog` 保留兼容。侧栏、总览与 ⌘K / Ctrl+K 搜索共用自动生成的组件目录，配套组件归入主演示分类，数量随源码同步。搜索支持中英文、模糊匹配与方向键 / Enter / ESC 操作。

Web 示例片段放在 `docs/.vitepress/examples/<组件名>.md`，同步时追加到对应组件文档；不要直接编辑生成的 `docs/components/`。全局 `<DemoCard>` 接收 `title`、`description`、`demo-id`、`default-collapsed` 与 `collapse-height`（默认 216px），支持默认插槽或 `#wxml` / `#ts` / `#json` / `#scss`；单文件隐藏切换条，复制只包含当前代码。`demo-id` 与 H5 演示中的 `id="demo-xxx"` 或 `data-demo="xxx"` 对应，可定位并高亮手机内的演示块。

`PhoneSimulator` 复用现有演示注册表和弹层上下文，工具条显示实际小程序路由，并提供刷新与扫码浮层。发布真实小程序码后，将图片放入 `docs/public/` 并在 `themeConfig.miniProgramQr` 配置图片路径（例如 `/mp-qrcode.png`）；未配置时显示待发布提示。

PageSheet、Dialog、ActionSheet、PrivacyPopup 的 H5 演示仅在手机视口内展示，支持统一进退场、深浅色、键盘操作及重置；Dialog 异步请求会在重置/卸载时取消。文档同步自动运行 `node scripts/check-h5-demos.mjs`：检查全部预览路由与注册表，配套组件参考页验证其主演示映射，缺失会阻止构建。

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

## 版本发布

提交、推送、合并 main、打标签、创建 GitHub Release 和发布 npm 的完整步骤，见 [发布流程指南](./RELEASING.md)。

文档站默认部署在 `https://static.maplehush.cn/ui/weapp/`。运行 `npm run docs:build` 后，将 `docs/dist/` **里面的全部文件和目录**上传到服务器 `/ui/weapp/` 对应目录，保持 `index.html`、`assets/`、`components/` 等同级。部署到独立域名根目录时使用 `DOCS_BASE=/ npm run docs:build`，并以同样的环境变量运行预览：`DOCS_BASE=/ npm run docs:preview`。重新发布时同时更新 HTML 和带哈希的静态资源，避免旧页面请求已移除的资源。
