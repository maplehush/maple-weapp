export interface ComponentItem {
  id: string;
  name: string;
  tag: string;
  desc: string;
}

export interface ComponentGroup {
  id: string;
  title: string;
  enTitle: string;
  desc: string;
  icon: string;
  items: ComponentItem[];
}

export const COMPONENT_GROUPS: ComponentGroup[] = [
  {
    id: "basic",
    title: "基础组件",
    enTitle: "Basic",
    desc: "按钮、图标、布局与基础交互",
    icon: "layout-grid",
    items: [
      {id:'config-provider',name:'ConfigProvider 全局配置',tag:'m-config-provider',desc:'全局主题、Token 覆写与弹层主题穿透'},
      {id:'text',name:'Text 文本',tag:'m-text',desc:'语义色、格式化与复制交互'},
      {
        id: "row",
        name: "Layout 布局",
        tag: "m-row / m-col",
        desc: "24 栅格、间距、偏移和弹性对齐",
      },
      {
        id: "link",
        name: "Link 链接",
        tag: "m-link",
        desc: "语义链接与原生路由跳转",
      },
      {
        id: "button",
        name: "Button 按钮",
        tag: "m-button",
        desc: "多种类型、主题、尺寸与状态交互",
      },
      {
        id: "icon",
        name: "Icon 图标",
        tag: "m-icon",
        desc: "Lucide 按需裁剪字体图标引擎",
      },
      {
        id: "divider",
        name: "Divider 分割线",
        tag: "m-divider",
        desc: "极细实线、虚线与左中右文案对齐",
      },
      {
        id: "loading",
        name: "Loading 加载",
        tag: "m-loading",
        desc: "环形与极光双风格加载指示器",
      },
      {
        id: "transition",
        name: "Transition 过渡动画",
        tag: "m-transition",
        desc: "双帧挂载、九种标准过渡与退出卸载",
      },
    ],
  },
  {
    id: "form",
    title: "表单组件",
    enTitle: "Form",
    desc: "输入、选择器、日历与上传",
    icon: "sliders-horizontal",
    items: [
      {id:'code-input',name:'CodeInput 验证码输入',tag:'m-code-input',desc:'整段输入、掩码与虚拟键盘联动'},
      { id: 'keyboard', name: 'Keyboard 键盘', tag: 'm-keyboard', desc: '五种输入模式与两套布局' },
      { id: 'slider', name: 'Slider 滑动选择器', tag: 'm-slider', desc: '动态计时与连续手势交互' },
      { id: 'rate', name: 'Rate 评分', tag: 'm-rate', desc: '动态计时与连续手势交互' },
      {
        id: "calendar",
        name: "Calendar 日历",
        tag: "m-calendar",
        desc: "单选、多选、区间与日期角标",
      },
      {
        id: "picker",
        name: "Picker 选择器",
        tag: "m-picker",
        desc: "底部选择与受控值交互",
      },
      {
        id: "date-time-picker",
        name: "DateTimePicker 时间选择器",
        tag: "m-date-time-picker",
        desc: "底部选择与受控值交互",
      },
      {
        id: "cascader",
        name: "Cascader 级联选择器",
        tag: "m-cascader",
        desc: "底部选择与受控值交互",
      },
      {
        id: "form",
        name: "Form 表单",
        tag: "m-form",
        desc: "表单布局、必填与异步规则校验",
      },
      {
        id: "switch",
        name: "Switch 开关",
        tag: "m-switch",
        desc: "受控/非受控切换、三档尺寸与加载态",
      },
      {
        id: "input",
        name: "Input 输入框",
        tag: "m-input",
        desc: "前缀图标、清除、密码显隐与错误提示",
      },
      {
        id: "textarea",
        name: "Textarea 多行文本",
        tag: "m-textarea",
        desc: "字数统计、自适应高度与边框模式",
      },
      {
        id: "search",
        name: "Search 搜索框",
        tag: "m-search",
        desc: "胶囊/圆角搜索栏、一键清除与动作区",
      },
      {
        id: "checkbox",
        name: "Checkbox 复选框",
        tag: "m-checkbox",
        desc: "独立勾选或分组多选，支持方形与圆形",
      },
      {
        id: "radio",
        name: "Radio 单选框",
        tag: "m-radio",
        desc: "分组单选与禁用态",
      },
      {
        id: "stepper",
        name: "Stepper 步进器",
        tag: "m-stepper",
        desc: "步长增减、最值限制与禁用态",
      },
      {
        id: "upload",
        name: "Upload 上传",
        tag: "m-upload",
        desc: "多图网格、全屏预览、删除与状态遮罩",
      },
    ],
  },
  {
    id: "display",
    title: "数据展示",
    enTitle: "Display",
    desc: "列表、标签、图片与进度展示",
    icon: "layers",
    items: [
      { id: 'watermark', name: 'Watermark 水印', tag: 'm-watermark', desc: '离屏绘制与无交互遮挡覆盖' },
      { id: 'album', name: 'Album 相册', tag: 'm-album', desc: '自适应网格与高清图预览' },
      { id: 'scroll-list', name: 'ScrollList 滚动列表', tag: 'm-scroll-list', desc: '纵向、横向滚动与联动进度指示条' },
      { id: 'paging-list', name: 'PagingList 分页列表', tag: 'm-paging-list', desc: '三种布局、下拉刷新与二维分页控制器' },
      { id: 'count-down', name: 'CountDown 倒计时', tag: 'm-count-down', desc: '动态计时与连续手势交互' },
      { id: 'grid', name: 'Grid 宫格', tag: 'm-grid', desc: '布局与交互展示' },
      {
        id: "cell",
        name: "Cell 单元格",
        tag: "m-cell",
        desc: "通栏或分组列表项、说明与箭头",
      },
      {
        id: "tag",
        name: "Tag 标签",
        tag: "m-tag",
        desc: "多主题、浅底/实心/描边与可关闭标签",
      },
      {
        id: "badge",
        name: "Badge 徽标",
        tag: "m-badge",
        desc: "小红点、数字角标与 99+ 封顶",
      },
      {
        id: "avatar",
        name: "Avatar 头像",
        tag: "m-avatar",
        desc: "圆形/圆角矩形、三档尺寸与文字图标兜底",
      },
      {
        id: "image",
        name: "Image 图片",
        tag: "m-image",
        desc: "渐进式加载、圆角与占位兜底",
      },
      {
        id: "swiper",
        name: "Swiper 轮播图",
        tag: "m-swiper",
        desc: "三套自定义指示器与露边卡片缩放",
      },
      {
        id: "progress",
        name: "Progress 进度条",
        tag: "m-progress",
        desc: "线形与环形双风格进度展示",
      },
      {
        id: "collapse",
        name: "Collapse 折叠面板",
        tag: "m-collapse",
        desc: "手风琴与多开折叠内容区",
      },
    ],
  },
  {
    id: "nav",
    title: "导航组件",
    enTitle: "Navigation",
    desc: "顶栏、流程步骤、索引与底部导航",
    icon: "compass",
    items: [
      { id: 'fab', name: 'Fab 悬浮按钮', tag: 'm-fab', desc: '视图层拖拽与贴边吸附菜单' },
      { id: 'dropdown-menu', name: 'DropdownMenu 下拉菜单', tag: 'm-dropdown-menu', desc: '精准底边展开与自定义筛选' },
      { id: 'sticky', name: 'Sticky 吸顶容器', tag: 'm-sticky', desc: '布局与交互展示' },
      {
        id: "steps",
        name: "Steps 步骤条",
        tag: "m-steps",
        desc: "导航与流程交互",
      },
      {
        id: "side-bar",
        name: "SideBar 侧边栏",
        tag: "m-side-bar",
        desc: "导航与流程交互",
      },
      {
        id: "index-list",
        name: "IndexList 索引列表",
        tag: "m-index-list",
        desc: "导航与流程交互",
      },
      {
        id: "navbar",
        name: "Navbar 导航栏",
        tag: "m-navbar",
        desc: "自适应状态栏与微信胶囊避让顶栏",
      },
      {
        id: "tabbar",
        name: "TabBar 标签栏",
        tag: "m-tabbar",
        desc: "交互标签栏、徽标与自定义主色",
      },
      {
        id: "tabs",
        name: "Tabs 标签页",
        tag: "m-tabs",
        desc: "横向滚动胶囊分类筛选条",
      },
      {
        id: "segmented",
        name: "Segmented 分段器",
        tag: "m-segmented",
        desc: "GPU 弹簧滑块分段控制器",
      },
      {
        id: "back-top",
        name: "BackTop 回到顶部",
        tag: "m-back-top",
        desc: "长列表悬浮一键返回顶部",
      },
    ],
  },
  {
    id: "feedback",
    title: "反馈组件",
    enTitle: "Feedback",
    desc: "确认框、轻提示、弹出层、动作面板与通告",
    icon: "message-circle",
    items: [
      { id: 'share-sheet', name: 'ShareSheet 分享面板', tag: 'm-share-sheet', desc: '多行分享菜单与微信原生转发' },
      { id: 'floating-panel', name: 'FloatingPanel 浮动面板', tag: 'm-floating-panel', desc: '多档阻尼吸附与内容滚动' },
      { id: 'notify', name: 'Notify 消息通知', tag: 'm-notify', desc: '顶部语义通知与命令调用' },
      { id: 'result', name: 'Result 结果页', tag: 'm-result', desc: '流程终态与主次操作' },
      { id: 'popover', name: 'Popover 弹出气泡', tag: 'm-popover', desc: '12 方位与双主题操作菜单' },
      { id: 'swipe-cell', name: 'SwipeCell 滑动操作', tag: 'm-swipe-cell', desc: 'WXS 双向滑动与异步关闭' },
      { id: 'overlay', name: 'Overlay 遮罩层', tag: 'm-overlay', desc: '布局与交互展示' },
      {
        id: "toast",
        name: "Toast 轻提示",
        tag: "m-toast",
        desc: "顶部毛玻璃胶囊轻提示",
      },
      {
        id: "popup",
        name: "Popup 弹出层",
        tag: "m-popup",
        desc: "基于 root-portal 穿透底栏的弹层",
      },
      {
        id: "page-sheet",
        name: "PageSheet 层叠页",
        tag: "m-page-sheet",
        desc: "微信原生 page-container 跟手下拉抽屉",
      },
      {
        id: "dialog",
        name: "Dialog 确认框",
        tag: "m-dialog",
        desc: "iOS 极简毛玻璃分割线确认框",
      },
      {
        id: "action-sheet",
        name: "ActionSheet 动作面板",
        tag: "m-action-sheet",
        desc: "底部上滑选项菜单、副标题与危险红项",
      },
      {
        id: "privacy-popup",
        name: "PrivacyPopup 隐私授权",
        tag: "m-privacy-popup",
        desc: "微信原生隐私保护授权弹窗",
      },
      {
        id: "notice-bar",
        name: "NoticeBar 通告栏",
        tag: "m-notice-bar",
        desc: "多主题通知提示、可关闭与跳转箭头",
      },
    ],
  },
  {
    id: "status",
    title: "状态占位",
    enTitle: "Status",
    desc: "骨架屏、空状态与加载更多",
    icon: "inbox",
    items: [
      {
        id: "skeleton",
        name: "Skeleton 骨架屏",
        tag: "m-skeleton",
        desc: "内容加载前的脉冲占位骨架",
      },
      {
        id: "empty",
        name: "Empty 空状态",
        tag: "m-empty",
        desc: "暂无数据与异常重试兜底视图",
      },
      {
        id: "load-more",
        name: "LoadMore 加载更多",
        tag: "m-load-more",
        desc: "列表底部加载、无更多与重试四态",
      },
    ],
  },
];

export function findGroupById(id: string): ComponentGroup | undefined {
  return COMPONENT_GROUPS.find((g) => g.id === id);
}

export function findComponentById(id: string): ComponentItem | undefined {
  if (id === "avatar-group") id = "avatar";
  for (const group of COMPONENT_GROUPS) {
    const found = group.items.find((item) => item.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getCatalogStats() {
  const totalComponents = COMPONENT_GROUPS.reduce(
    (sum, g) => sum + g.items.length,
    0,
  );
  return {
    groupCount: COMPONENT_GROUPS.length,
    componentCount: totalComponents,
  };
}
