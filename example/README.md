# 原生展台

「组件 / 我的」使用 app.json 的 custom tabBar，由 custom-tab-bar 承载 m-tabbar，通过 wx.switchTab 切换并保留页面。页内不再挂载底栏，底部留白适配安全区。

首帧 data 同步调用 getInitialThemeData()；主题通过订阅同步到已加载的 Tab 页和独立底栏，相同模式与配色不重复更新整页。onShow 同步激活项和原生窗口颜色，卸载取消订阅。

底栏使用字符串 0 / 1，与 m-tabbar-item 的 value 类型一致。切换失败回滚，重复请求和非法索引忽略。样式复用 src/styles/theme-vars。

Form 展台有四个编号分组。pages 目录不使用原生 picker / switch / radio / checkbox / slider；选择类配置统一使用 m-picker 等库组件。库内部的 input、picker-view、scroll-view 等原生实现保留。

微信开发者工具重新编译 app.json 后，真机验证快速切 Tab、换肤同步、键盘焦点及横向小尺寸表单。无闪烁表现以客户端验收为准。


## 三端回顶联动

自定义 TabBar 监听 reclick：当前页面若提供 onTabReclick() 则交给页面处理，否则调用 wx.pageScrollTo 回顶；切换路由期间忽略重复点击。保留字符串 value="0" / "1"，与 TabbarItem 的 String 属性一致。

ScrollList 展台：header 内 Navbar 关闭 auto-back-top，由列表自动承接；外置毛玻璃及多 Tab 顶栏手动选择当前列表实例回顶。多 Tab 的 enable-back-to-top 仅对当前可见实例开启。

iOS 状态栏回顶、Android 标题手势、左右操作区隔离与原生 Tab 重复点击需在微信真机验收。


自定义 TabBar 样式仅引用小程序目录内构建的 `miniprogram_npm/maple-weapp/styles/theme.wxss`，不跨 miniprogramRoot 引入源码 SCSS。开发阶段关闭 ignoreDevUnusedFiles，避免忽略增量构建新增的独立 JS 依赖；lazyCodeLoading 仍保留。更换 npm 构建产物后若工具仍报告已有模块不存在，请清除编译缓存与项目文件列表缓存后重新编译。


## 离线演示图片

所有演示图片从 `utils/demo-assets.ts` 引入，复用 `assets/demo/` 内的 6 张风景与 2 张头像，总计 158.6KB。风景分别为 640×420 / 640×640，头像为 200×200。Empty / Result 插画继续使用内嵌 SVG；`not-exist.jpg` 是故意不存在的加载失败示例。

刷新图片运行 `node scripts/download-demo-images.mjs`。脚本沿用文档的主/备用源，检查 JPEG 和尺寸；超过 180KB 时在 macOS 上使用系统内置 sips 压缩，未增加 npm 依赖。其他系统可直接使用仓库内已压缩图片。下载或校验失败不会把错误响应安装到图片池。

构建会检查 8 图数量、尺寸、体积、本地引用及展台运行代码中的外链。独立回归检查：`node --test scripts/tests/demo-assets.test.mjs`。图片只存在于展台，不进入组件库 dist / npm 包；原来重复的两张展台 PNG 已收敛到图片池，文档站自己的图片保持可用。


视觉精修新增 empty-custom.png / result-custom.png 两张轻量 PNG 插画，复用现有离线矢量资源栅格化，避免 iOS 原生 image 对 SVG 数据地址的兼容问题。当前演示池为 8 张 JPEG + 2 张 PNG，共 177.4KB；下载脚本为 PNG 预留体积，构建仍严格校验 180KB 上限。PageSheet 保留原生 page-container；Popup 海报采用 closeable 与 close-position，旧 show-close / close-btn-position 仍兼容。
