import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';

import { format } from 'prettier';
import ts from 'typescript';

const PKG_DIR = fileURLToPath(new URL('../src/', import.meta.url));
const args = process.argv.slice(2);
if (args.some((arg) => arg !== '--force')) {
  throw new Error('用法：npm run docs:readme -- [--force]');
}
const force = args.includes('--force');

const COMPONENTS = [
  {
    dir: 'config-provider',
    title: 'ConfigProvider 全局主题配置',
    desc: '页面级主题容器，统一注入浅色/暗黑模式与三级 CSS Token 变量，支持 100vh 防露白。',
    usage: `<m-config-provider theme="{{theme}}" theme-vars="{{themeVars}}">\n  <view>页面主体内容</view>\n</m-config-provider>`,
    props: [
      ['theme', '`String`', '主题模式：`light` / `dark`'],
      ['theme-vars', '`String`', '自定义主题色 CSS 变量串（如 `--m-primary-color:#fa541c;`）'],
      ['custom-style', '`String`', '根节点自定义行内样式'],
    ],
    events: [],
    cssVars: [
      ['--m-bg-page', '#f7f7f8', '页面默认底色'],
      ['--m-text-primary', '#18181b', '默认主文字色'],
    ],
  },
  {
    dir: 'button',
    title: 'Button 按钮',
    desc: '正交四维设计（color / variant / size / shape）的通用按钮，兼容微信原生 open-type 能力。',
    usage: `<m-button color="primary" shape="round" block="{{true}}" bind:click="onTap">主按钮</m-button>\n<m-button color="danger" variant="outlined" loading="{{loading}}">删除</m-button>`,
    props: [
      ['color', '`String`', '语义色：`default` / `primary` / `danger` / `success` / `warning`'],
      ['variant', '`String`', '变体：`solid` / `outlined` / `dashed` / `filled` / `text`'],
      ['size', '`String`', '尺寸：`small` / `medium` / `large`'],
      ['shape', '`String`', '形状：`rectangle` / `round` / `circle`'],
      ['block', '`Boolean`', '是否为块级通栏按钮'],
      ['disabled', '`Boolean`', '是否禁用'],
      ['loading', '`Boolean`', '是否显示加载态'],
      ['icon', '`String`', '前置图标名称'],
      ['open-type', '`String`', '透传微信原生开放能力（如 `share` / `chooseAvatar`）'],
    ],
    events: [
      ['bind:click', '`detail`', '点击按钮时触发（禁用与加载态不触发）'],
      ['bind:chooseavatar', '`detail`', '`open-type="chooseAvatar"` 时触发'],
    ],
    cssVars: [
      ['--m-button-height', '80rpx', '按钮高度'],
      ['--m-button-radius', 'var(--m-radius-default)', '按钮圆角'],
      ['--m-button-primary-bg', 'var(--m-primary-color)', '主按钮背景色'],
    ],
  },
  {
    dir: 'icon',
    title: 'Icon 图标',
    desc: '基于 Lucide 按需裁剪子集字体，同时支持图片路径、单色 SVG mask 变色与外部字体扩展。',
    usage: `<m-icon name="sparkles" size="36rpx" color="var(--m-primary-color)" />\n<m-icon name="{{svgDataUri}}" mask="{{true}}" size="36rpx" color="var(--m-primary-color)" />`,
    props: [
      ['name', '`String`', '内置图标名、图片路径或 SVG Data URI'],
      ['size', '`String | Number`', '图标尺寸'],
      ['color', '`String`', '图标颜色（默认继承父级 `color`）'],
      ['spin', '`Boolean`', '是否开启持续旋转动画'],
      ['prefix', '`String`', '外部自定义字体类名前缀'],
      ['mask', '`Boolean`', '图片/SVG 路径模式下开启 CSS mask 随色渲染'],
    ],
    events: [['bind:tap', '`-`', '点击图标时触发']],
    cssVars: [],
  },
  {
    dir: 'tag',
    title: 'Tag 标签',
    desc: '用于展示分类、状态、属性等轻量标记信息，支持浅底、实心、描边与可关闭。',
    usage: `<m-tag color="primary">主题</m-tag>\n<m-tag color="success" variant="solid" shape="round">实心</m-tag>\n<m-tag color="danger" variant="outlined" closable="{{true}}" bind:close="onClose">可关闭</m-tag>`,
    props: [
      ['color', '`String`', '语义色及预设色：`default` / `primary` / `success` / `warning` / `danger` / `blue` / `cyan` / `green` / `orange` / `red` / `purple` / `magenta`'],
      ['variant', '`String`', '变体：`outlined` / `filled` / `solid`'],
      ['size', '`String`', '尺寸：`small` / `medium` / `large`'],
      ['shape', '`String`', '形状：`square` / `round`'],
      ['closable', '`Boolean`', '是否可关闭'],
    ],
    events: [
      ['bind:click', '`-`', '点击标签时触发'],
      ['bind:close', '`-`', '点击关闭按钮时触发'],
    ],
    cssVars: [
      ['--m-tag-height', '44rpx', '标签高度'],
      ['--m-tag-padding-x', '16rpx', '水平内边距'],
      ['--m-tag-radius', '10rpx', '圆角'],
    ],
  },
  {
    dir: 'image',
    title: 'Image 图片',
    desc: '增强版图片组件，内置主题色三光斑弥散流光占位、渐显淡入与裂图兜底。',
    usage: `<m-image src="{{url}}" radius="20rpx" placeholder="mesh" mode="aspectFill" />`,
    props: [
      ['src', '`String`', '图片资源地址'],
      ['mode', '`String`', '裁剪与缩放模式，同原生 `<image>`'],
      ['lazy-load', '`Boolean`', '是否开启懒加载'],
      ['radius', '`String | Number`', '图片圆角'],
      ['placeholder', '`String`', '加载占位：`mesh`（流光）/ `none`'],
    ],
    events: [
      ['bind:load', '`detail`', '图片加载完成时触发'],
      ['bind:error', '`detail`', '图片加载失败时触发'],
    ],
    cssVars: [['--m-image-bg', 'var(--m-bg-subtle)', '底色']],
  },
  {
    dir: 'input',
    title: 'Input 输入框',
    desc: '单行表单输入框，支持受控/非受控、前缀图标、一键清除、密码显隐切换与错误提示。',
    usage: `<m-input label="邮箱" value="{{email}}" clearable="{{true}}" bind:change="onEmailChange" />\n<m-input label="密码" password="{{true}}" clearable="{{true}}" />`,
    props: [
      ['value / default-value', '`String`', '受控值 / 非受控默认值'],
      ['label', '`String`', '左侧标题'],
      ['placeholder', '`String`', '占位提示文案'],
      ['type', '`String`', '输入类型：`text` / `number` / `idcard` / `digit` / `nickname`'],
      ['password', '`Boolean`', '是否为密码输入（自动附带显隐切换按钮）'],
      ['clearable', '`Boolean`', '是否显示一键清除按钮'],
      ['disabled', '`Boolean`', '是否禁用'],
      ['status', '`String`', '状态：`default` / `error`'],
      ['tips', '`String`', '底部辅助或错误提示文案'],
      ['prefix-icon', '`String`', '前置图标名'],
      ['bordered', '`Boolean`', '是否显示底部分割线'],
    ],
    events: [
      ['bind:change', '`{ value, cursor }`', '输入内容变化时触发'],
      ['bind:clear', '`-`', '点击清除按钮时触发'],
      ['bind:focus / blur / confirm', '`detail`', '聚焦 / 失焦 / 点击键盘完成时触发'],
    ],
    cssVars: [
      ['--m-input-bg', 'var(--m-bg-container)', '背景色'],
      ['--m-input-label-width', '148rpx', '左侧标签宽度'],
    ],
  },
  {
    dir: 'textarea',
    title: 'Textarea 多行文本',
    desc: '多行文本输入域，支持受控/非受控、字数统计、自适应高度与边框/通栏双模式。',
    usage: `<m-textarea label="反馈" value="{{text}}" maxlength="{{200}}" bordered="{{true}}" bind:change="onChange" />`,
    props: [
      ['value / default-value', '`String`', '受控值 / 非受控默认值'],
      ['label', '`String`', '顶部标题'],
      ['placeholder', '`String`', '占位提示文案'],
      ['maxlength', '`Number`', '最大输入长度'],
      ['show-count', '`Boolean`', '是否展示右下角字数统计'],
      ['auto-height', '`Boolean`', '是否随内容自动撑高'],
      ['bordered', '`Boolean`', '是否启用圆角边框模式'],
      ['disabled', '`Boolean`', '是否禁用'],
    ],
    events: [
      ['bind:change', '`{ value, cursor }`', '内容变化时触发'],
      ['bind:focus / blur', '`detail`', '聚焦 / 失焦时触发'],
    ],
    cssVars: [['--m-textarea-min-height', '160rpx', '最小输入高度']],
  },
  {
    dir: 'search',
    title: 'Search 搜索框',
    desc: '用于关键词检索的搜索输入栏，支持胶囊/方形圆角、一键清除与右侧动作区。',
    usage: `<m-search value="{{keyword}}" placeholder="搜索..." action="搜索" bind:change="onChange" bind:search="onSearch" />`,
    props: [
      ['value / default-value', '`String`', '受控值 / 非受控默认值'],
      ['placeholder', '`String`', '占位文案'],
      ['shape', '`String`', '形状：`round` / `square`'],
      ['action', '`String`', '右侧动作文案（传空则隐藏）'],
      ['focus', '`Boolean`', '是否自动聚焦'],
      ['clearable', '`Boolean`', '是否显示清除按钮'],
      ['disabled', '`Boolean`', '是否禁用'],
    ],
    events: [
      ['bind:change', '`{ value }`', '输入变化时触发'],
      ['bind:search', '`{ value }`', '点击键盘搜索键时触发'],
      ['bind:action-click', '`{ value }`', '点击右侧动作区时触发'],
      ['bind:clear', '`-`', '点击清除按钮时触发'],
    ],
    cssVars: [
      ['--m-search-height', '72rpx', '搜索框高度'],
      ['--m-search-bg', 'var(--m-bg-subtle)', '搜索框底色'],
    ],
  },
  {
    dir: 'switch',
    title: 'Switch 开关',
    desc: '用于二元状态切换，接入 controlledBehavior 支持受控与非受控双模式、三档尺寸与加载态。',
    usage: `<m-switch value="{{checked}}" bind:change="onSwitchChange" />`,
    props: [
      ['value / default-value', '`Boolean`', '受控开关状态 / 默认值'],
      ['size', '`String`', '尺寸：`small` / `medium` / `large`'],
      ['disabled', '`Boolean`', '是否禁用'],
      ['loading', '`Boolean`', '是否处于异步加载态'],
    ],
    events: [['bind:change', '`{ value: boolean }`', '开关状态切换时触发']],
    cssVars: [['--m-switch-checked-bg', 'var(--m-primary-color)', '开启态轨道背景色']],
  },
  {
    dir: 'checkbox',
    title: 'Checkbox 复选框',
    desc: '支持独立勾选（协议确认场景）或配合 `<m-checkbox-group>` 进行多选。',
    usage: `<m-checkbox value="{{agree}}" shape="round" bind:change="onAgree">同意用户协议</m-checkbox>\n<m-checkbox-group value="{{list}}" bind:change="onGroupChange">\n  <m-checkbox name="a" label="选项 A" />\n  <m-checkbox name="b" label="选项 B" />\n</m-checkbox-group>`,
    props: [
      ['value / default-value', '`Boolean`', '独立使用时的受控/默认勾选状态'],
      ['name', '`String`', '在 `<m-checkbox-group>` 中的唯一标识'],
      ['label', '`String`', '选项文案'],
      ['shape', '`String`', '选框形状：`square` / `round`'],
      ['disabled', '`Boolean`', '是否禁用'],
    ],
    events: [['bind:change', '`{ value }`', '勾选状态变化时触发']],
    cssVars: [['--m-checkbox-checked-color', 'var(--m-primary-color)', '选中色']],
  },
  {
    dir: 'radio',
    title: 'Radio 单选框',
    desc: '配合 `<m-radio-group>` 使用的互斥单选控件，支持受控/非受控与禁用态。',
    usage: `<m-radio-group value="{{mode}}" bind:change="onModeChange">\n  <m-radio name="light" label="浅色模式" />\n  <m-radio name="dark" label="暗夜模式" />\n</m-radio-group>`,
    props: [
      ['name', '`String`', '在 `<m-radio-group>` 中的唯一标识'],
      ['label', '`String`', '选项文案'],
      ['disabled', '`Boolean`', '是否禁用'],
    ],
    events: [['bind:change（Group）', '`{ value: string }`', '选中项变化时由 `<m-radio-group>` 触发']],
    cssVars: [['--m-radio-checked-color', 'var(--m-primary-color)', '选中色']],
  },
  {
    dir: 'stepper',
    title: 'Stepper 步进器',
    desc: '用于数量增减控制，支持最值范围、自定义步长、手动输入与两档尺寸。',
    usage: `<m-stepper value="{{count}}" min="{{1}}" max="{{10}}" step="{{1}}" bind:change="onCountChange" />`,
    props: [
      ['value / default-value', '`Number`', '受控数值 / 默认值'],
      ['min / max', '`Number`', '最小值 / 最大值'],
      ['step', '`Number`', '每次增减步长'],
      ['size', '`String`', '尺寸：`small` / `medium`'],
      ['disabled', '`Boolean`', '是否整体禁用'],
      ['disable-input', '`Boolean`', '是否禁止手动输入'],
    ],
    events: [['bind:change', '`{ value: number }`', '数值变化时触发']],
    cssVars: [['--m-stepper-size', '56rpx', '按钮与输入框高度']],
  },
  {
    dir: 'cell',
    title: 'Cell 单元格',
    desc: '列表项与设置项基础载体，可配合 `<m-cell-group>` 组成圆角分组卡片。',
    usage: `<m-cell-group>\n  <m-cell title="外观与主题" value="炽枫橙" is-link="{{true}}" bind:click="onGo" />\n</m-cell-group>`,
    props: [
      ['title', '`String`', '左侧主标题'],
      ['desc', '`String`', '标题下方描述文案'],
      ['value', '`String`', '右侧辅助内容'],
      ['icon', '`String`', '左侧图标名'],
      ['is-link', '`Boolean`', '是否展示右侧跳转箭头'],
    ],
    events: [['bind:click', '`-`', '点击单元格时触发']],
    cssVars: [['--m-cell-bg', 'var(--m-bg-container)', '单元格背景色']],
  },
  {
    dir: 'badge',
    title: 'Badge 徽标',
    desc: '挂载在图标、头像或按钮右上角的小红点或数字角标，支持 99+ 封顶与偏移量微调。',
    usage: `<m-badge count="{{128}}" max-count="{{99}}">\n  <m-avatar alt="枫" />\n</m-badge>`,
    props: [
      ['count', '`String | Number`', '展示的数字或短文案'],
      ['dot', '`Boolean`', '是否仅展示小红点'],
      ['max-count', '`Number`', '数字封顶值'],
      ['show-zero', '`Boolean`', '数值为 0 时是否展示'],
      ['color', '`String`', '自定义背景色'],
      ['offset', '`Number[]`', '位置偏移 `[x, y]`（单位 rpx）'],
    ],
    events: [],
    cssVars: [['--m-badge-bg', 'var(--m-danger-color)', '徽标背景色']],
  },
  {
    dir: 'avatar',
    title: 'Avatar 头像',
    desc: '展示用户或对象头像，支持圆形/圆角矩形、三档尺寸与图片加载失败自动回退文字/图标。',
    usage: `<m-avatar src="{{avatarUrl}}" alt="枫" size="large" shape="circle" />`,
    props: [
      ['src', '`String`', '头像图片地址'],
      ['alt', '`String`', '无图或裂图时展示的文字'],
      ['icon', '`String`', '无图且无 alt 时的兜底图标'],
      ['size', '`String | Number`', '`small` / `medium` / `large` 或自定义尺寸'],
      ['shape', '`String`', '形状：`circle` / `round`'],
    ],
    events: [
      ['bind:click', '`-`', '点击头像时触发'],
      ['bind:error', '`detail`', '图片加载失败时触发'],
    ],
    cssVars: [['--m-avatar-bg', 'var(--m-primary-color-light)', '默认兜底背景色']],
  },
  {
    dir: 'divider',
    title: 'Divider 分割线',
    desc: '用于分隔内容区块的极细分割线，支持虚线与左/中/右文案对齐。',
    usage: `<m-divider content="已经到底了" dashed="{{true}}" />`,
    props: [
      ['content', '`String`', '分割线文案'],
      ['align', '`String`', '文案对齐：`left` / `center` / `right`'],
      ['dashed', '`Boolean`', '是否为虚线'],
    ],
    events: [],
    cssVars: [['--m-divider-line-color', 'var(--m-border-level-2-color)', '线条颜色']],
  },
  {
    dir: 'progress',
    title: 'Progress 进度条',
    desc: '展示任务或下载进度，支持线形与纯 CSS 环形双风格及 4 套语义状态色。',
    usage: `<m-progress percentage="{{68}}" />\n<m-progress theme="circle" percentage="{{80}}" status="success" />`,
    props: [
      ['percentage', '`Number`', '进度百分比（0 - 100）'],
      ['theme', '`String`', '风格：`line` / `circle`'],
      ['status', '`String`', '状态：`default` / `success` / `warning` / `error`'],
      ['show-info', '`Boolean`', '是否显示百分比文案'],
      ['stroke-width', '`String | Number`', '线条粗细'],
      ['size', '`String | Number`', '环形模式直径'],
    ],
    events: [],
    cssVars: [
      ['--m-progress-color', 'var(--m-primary-color)', '填充色'],
      ['--m-progress-track-color', 'var(--m-bg-color-component)', '轨道色'],
    ],
  },
  {
    dir: 'collapse',
    title: 'Collapse 折叠面板',
    desc: '配合 `<m-collapse-item>` 折叠/展开长内容，支持多开与手风琴模式。',
    usage: `<m-collapse value="{{active}}" accordion="{{true}}" bind:change="onChange">\n  <m-collapse-item name="1" title="常见问题">详细解答内容</m-collapse-item>\n</m-collapse>`,
    props: [
      ['value / default-value', '`String | String[]`', '展开项标识（手风琴模式为字符串，多开为数组）'],
      ['accordion', '`Boolean`', '是否开启手风琴模式'],
    ],
    events: [['bind:change', '`{ value }`', '展开项变化时触发']],
    cssVars: [['--m-collapse-bg', 'var(--m-bg-container)', '面板背景色']],
  },
  {
    dir: 'navbar',
    title: 'Navbar 导航栏',
    desc: '自适应状态栏与微信胶囊避让的自定义顶栏，支持整屏真居中标题、副标题、毛玻璃与暗底预览态。',
    usage: `<m-navbar title="全馆搜索" title-align="center" show-back="{{true}}" />\n<m-navbar title="枫叶收藏馆" subtitle="视觉画廊" title-align="left" />`,
    props: [
      ['title', '`String`', '主标题'],
      ['subtitle', '`String`', '副标题（适合左对齐主 Tab）'],
      ['title-align', '`String`', '标题对齐：`center`（100% 整屏真居中）/ `left`'],
      ['variant', '`String`', '外观：`glass` / `solid` / `overlay`（暗底预览，返回键带圆托）'],
      ['show-back', '`Boolean`', '是否显示左侧返回按钮'],
      ['fixed', '`Boolean`', '是否固定在顶部'],
      ['placeholder', '`Boolean`', '是否生成等高占位块'],
      ['glass', '`Boolean`', '是否开启毛玻璃背景'],
      ['bordered', '`Boolean`', '是否显示底部分割线'],
    ],
    events: [
      ['bind:back', '`-`', '点击返回按钮时触发'],
      ['bind:height-change', '`{ height: number }`', '测量完成返回顶栏总高度（px）'],
    ],
    cssVars: [
      ['--m-navbar-bg', 'var(--m-bg-container)', '背景色'],
      ['--m-navbar-glass-bg', 'var(--m-bg-glass)', '毛玻璃背景色'],
    ],
  },
  {
    dir: 'tabs',
    title: 'Tabs 标签页',
    desc: '横向滚动胶囊分类条，默认首尾与页面列表严丝合缝对齐，滚动时平滑贴边滑出。',
    usage: `<m-tabs options="{{tabs}}" value="{{active}}" bind:change="onTabChange" />`,
    props: [
      ['options', '`TabOption[]`', '选项数组 `{ value, label, disabled? }`'],
      ['value / default-value', '`String`', '受控选中值 / 默认值'],
    ],
    events: [['bind:change', '`{ value, index }`', '切换选项时触发']],
    cssVars: [
      ['--m-tabs-padding-x', '28rpx', '首尾对齐留白'],
      ['--m-tabs-active-bg', 'var(--m-primary-color)', '选中胶囊背景色'],
    ],
  },
  {
    dir: 'segmented',
    title: 'Segmented 分段控制器',
    desc: '带 GPU 弹簧滑块的分段切换器，支持 sm / md / lg 三档尺寸与 inline 紧凑自适应宽度。',
    usage: `<m-segmented options="{{modes}}" value="{{mode}}" size="lg" bind:change="onChange" />`,
    props: [
      ['options', '`SegmentedOption[]`', '选项数组 `{ value, label }`'],
      ['value / default-value', '`String`', '受控选中值 / 默认值'],
      ['size', '`String`', '尺寸：`sm` / `md` / `lg`'],
      ['inline', '`Boolean`', '是否按内容自适应紧凑宽度'],
    ],
    events: [['bind:change', '`{ value, index }`', '切换选项时触发']],
    cssVars: [
      ['--m-segmented-height', '60rpx', '控件高度'],
      ['--m-segmented-active-bg', 'var(--m-primary-color)', '滑块激活背景色'],
    ],
  },
  {
    dir: 'tabbar',
    title: 'Tabbar 底部导航栏',
    desc: '配合 `<m-tabbar-item>` 使用的毛玻璃底部标签栏，自动适配 iPhone 底部安全区。',
    usage: `<m-tabbar value="{{active}}" bind:change="onChange">\n  <m-tabbar-item value="home" icon="layout-grid" label="组件" />\n  <m-tabbar-item value="mine" icon="sliders-horizontal" label="我的" />\n</m-tabbar>`,
    props: [
      ['value / default-value', '`String`', '当前选中项标识'],
      ['fixed', '`Boolean`', '是否固定在底部'],
      ['glass', '`Boolean`', '是否开启毛玻璃背景'],
      ['bordered', '`Boolean`', '是否显示顶部分割线'],
      ['safe-area-inset-bottom', '`Boolean`', '是否适配底部安全区'],
    ],
    events: [['bind:change', '`{ value: string }`', '切换底栏项时触发']],
    cssVars: [['--m-tabbar-active-color', 'var(--m-primary-color)', '选中项文字与图标色']],
  },
  {
    dir: 'back-top',
    title: 'BackTop 回到顶部',
    desc: '长列表右下角悬浮回到顶部按钮，一键平滑滚动至页面顶部。',
    usage: `<m-back-top visible="{{showBackTop}}" text="顶部" />`,
    props: [
      ['visible', '`Boolean`', '是否显示'],
      ['theme', '`String`', '形状：`round` / `half-round`'],
      ['text', '`String`', '按钮文字'],
      ['icon', '`String`', '图标名'],
      ['fixed', '`Boolean`', '是否固定定位'],
      ['bottom / right', '`String`', '定位偏移'],
    ],
    events: [['bind:to-top', '`-`', '点击回到顶部后触发']],
    cssVars: [['--m-back-top-bg', 'var(--m-bg-container)', '按钮背景色']],
  },
  {
    dir: 'popup',
    title: 'Popup 弹出层',
    desc: '基于 `<root-portal>` 的通用遮罩弹出层，天然穿透自定义底栏，支持多实例共存与主题透传。',
    usage: `<m-popup visible="{{show}}" placement="bottom" theme="{{theme}}" theme-vars="{{themeVars}}" bind:close="onClose">\n  <view style="padding: 32rpx;">弹层内容</view>\n</m-popup>`,
    props: [
      ['visible', '`Boolean`', '是否展示'],
      ['placement', '`String`', '弹出位置：`bottom` / `center` / `top`'],
      ['close-on-overlay-click', '`Boolean`', '点击遮罩是否触发关闭'],
      ['z-index', '`Number`', '层级'],
      ['theme / theme-vars', '`String`', '透传主题模式与变量串'],
    ],
    events: [['bind:close', '`-`', '点击遮罩请求关闭时触发']],
    cssVars: [['--m-popup-bg', 'var(--m-bg-container)', '弹层面板背景色']],
  },
  {
    dir: 'dialog',
    title: 'Dialog 确认框',
    desc: 'iOS 极简风格模态确认框，支持 `Dialog.confirm()` / `Dialog.alert()` 命令式调用（自动定位当前页面实例）。',
    usage: `<m-dialog id="m-dialog" theme="{{theme}}" theme-vars="{{themeVars}}" />\n// JS:\n// const ok = await Dialog.confirm({ title: '确认删除', content: '删除后不可恢复', confirmTheme: 'danger' });`,
    props: [
      ['theme / theme-vars', '`String`', '透传主题模式与变量串'],
      ['z-index', '`Number`', '层级'],
    ],
    events: [
      ['bind:confirm', '`-`', '点击确认按钮时触发'],
      ['bind:cancel', '`-`', '点击取消按钮时触发'],
    ],
    cssVars: [
      ['--m-dialog-confirm-color', 'var(--m-primary-color)', '主确认按钮色'],
      ['--m-dialog-danger-color', 'var(--m-danger-color)', '危险确认按钮色'],
    ],
  },
  {
    dir: 'toast',
    title: 'Toast 轻提示',
    desc: '顶部悬浮轻提示，支持 `Toast.info()` / `Toast.success()` / `Toast.error()` 命令式调用，页面卸载自动清理定时器。',
    usage: `<m-toast id="m-toast" />\n// JS:\n// Toast.success({ message: '已保存至相册' });`,
    props: [['z-index', '`Number`', '层级']],
    events: [],
    cssVars: [],
  },
  {
    dir: 'action-sheet',
    title: 'ActionSheet 动作面板',
    desc: '基于 `<m-popup>` 封装的底部操作菜单，支持顶部说明、副标题、禁用态与危险红项。',
    usage: `<m-action-sheet visible="{{show}}" items="{{items}}" bind:select="onSelect" bind:close="onClose" />`,
    props: [
      ['visible', '`Boolean`', '是否展示'],
      ['description', '`String`', '顶部说明文案'],
      ['items', '`ActionSheetItem[]`', '选项数组 `{ label, subname?, value?, danger?, disabled? }`'],
      ['cancel-text', '`String`', '底部取消按钮文案'],
      ['show-cancel', '`Boolean`', '是否展示取消按钮'],
      ['theme / theme-vars', '`String`', '透传主题'],
    ],
    events: [
      ['bind:select', '`{ item, index, value }`', '选中某项时触发'],
      ['bind:cancel / close', '`-`', '取消或关闭时触发'],
    ],
    cssVars: [['--m-action-sheet-bg', 'var(--m-bg-container)', '面板背景色']],
  },
  {
    dir: 'notice-bar',
    title: 'NoticeBar 通告栏',
    desc: '用于顶部或模块内的系统公告提示，支持四套色阶、前置图标、可关闭或跳转箭头。',
    usage: `<m-notice-bar theme="warning" content="当前处于本地开发模式" closable="{{true}}" />`,
    props: [
      ['content', '`String`', '通告文案'],
      ['theme', '`String`', '色阶：`primary` / `warning` / `error` / `default`'],
      ['prefix-icon', '`String`', '前置图标名'],
      ['closable', '`Boolean`', '是否显示关闭按钮'],
      ['is-link', '`Boolean`', '是否显示右侧箭头'],
    ],
    events: [
      ['bind:click', '`-`', '点击通告栏时触发'],
      ['bind:close', '`-`', '点击关闭按钮时触发'],
    ],
    cssVars: [],
  },
  {
    dir: 'privacy-popup',
    title: 'PrivacyPopup 隐私授权弹窗',
    desc: '封装微信原生 `wx.onNeedPrivacyAuthorization` 与 `agreePrivacyAuthorization`，零业务耦合。',
    usage: `<m-privacy-popup protocol-name="《小程序隐私保护指引》" theme="{{theme}}" theme-vars="{{themeVars}}" />`,
    props: [
      ['visible', '`Boolean`', '外部受控展示（默认自动监听微信隐私拦截事件）'],
      ['title', '`String`', '弹窗标题'],
      ['desc / sub-desc', '`String`', '引导正文与补充说明'],
      ['protocol-name', '`String`', '协议链接名称'],
      ['confirm-text / cancel-text', '`String`', '按钮文案'],
      ['theme / theme-vars', '`String`', '透传主题'],
    ],
    events: [
      ['bind:agree / disagree / close', '`-`', '用户同意、拒绝或关闭时触发'],
      ['bind:open-contract', '`-`', '点击协议链接时触发'],
    ],
    cssVars: [],
  },
  {
    dir: 'skeleton',
    title: 'Skeleton 骨架屏',
    desc: '内容加载前的脉冲占位骨架，提升首屏等待体感。',
    usage: `<m-skeleton rows="{{3}}" />`,
    props: [['rows', '`Number`', '占位行数']],
    events: [],
    cssVars: [['--m-skeleton-bg', 'var(--m-bg-subtle)', '骨架条底色']],
  },
  {
    dir: 'empty',
    title: 'Empty 空状态',
    desc: '暂无数据或网络异常时的通用空态占位视图，支持操作按钮及默认插槽。',
    usage: `<m-empty title="暂无数据" description="换个关键词试试吧" />`,
    props: [
      ['icon', '`String`', '图标名'],
      ['title', '`String`', '主标题'],
      ['desc', '`String`', '辅助描述文案'],
    ],
    events: [],
    cssVars: [['--m-empty-padding', '72rpx 40rpx', '容器内边距']],
  },
  {
    dir: 'loading',
    title: 'Loading 加载指示器',
    desc: '纯 CSS 零图片加载动画，提供环形（circular）与极光（aurora）两种风格及水平/垂直排布。',
    usage: `<m-loading theme="aurora" layout="vertical" text="加载中..." />`,
    props: [
      ['text', '`String`', '加载提示文案'],
      ['theme', '`String`', '风格：`circular` / `aurora`'],
      ['layout', '`String`', '排布：`horizontal` / `vertical`'],
      ['size', '`String | Number`', '动画尺寸'],
      ['color', '`String`', '自定义颜色'],
    ],
    events: [],
    cssVars: [['--m-loading-color', 'var(--m-primary-color)', '指示器颜色']],
  },
  {
    dir: 'load-more',
    title: 'LoadMore 加载更多',
    desc: '列表底部四态组件，统一承接加载中、点击加载、无更多数据与失败重试。',
    usage: `<m-load-more status="{{loadStatus}}" bind:retry="onRetry" />`,
    props: [
      ['status', '`String`', '状态：`idle` / `loading` / `nomore` / `error`'],
      ['loading-text / nomore-text / error-text', '`String`', '各状态展示文案'],
    ],
    events: [['bind:retry', '`-`', '失败态点击重试时触发']],
    cssVars: [['--m-load-more-padding', '28rpx 0', '上下内边距']],
  },
];

const additionalDocs = [
  { dir: 'transition', title: 'Transition 过渡动画', desc: '双帧挂载、进退场与超时兜底的原生动画组件。', usage: '<m-transition visible="{{visible}}" name="fade-up"><view>内容</view></m-transition>', events: [['bind:after-enter', '—', '入场结束'], ['bind:after-leave', '—', '退场结束']] },
  {
    dir: 'cell-group',
    title: 'CellGroup 单元格组',
    desc: '为一组 Cell 提供统一的表面和圆角。',
    usage: '<m-cell-group>\n  <m-cell title="偏好设置" is-link="{{true}}" />\n</m-cell-group>',
  },
  {
    dir: 'checkbox-group',
    title: 'CheckboxGroup 复选框组',
    desc: '通过子项的 name 统一管理多选值。',
    usage:
      '<m-checkbox-group value="{{selected}}" bind:change="onChange">\n  <m-checkbox name="news" label="订阅消息" />\n</m-checkbox-group>',
    props: [['value / default-value', '`String[]`', '选中的子项名称']],
    events: [['bind:change', '`{ value: string[] }`', '选择变化时触发']],
  },
  {
    dir: 'radio-group',
    title: 'RadioGroup 单选框组',
    desc: '通过子项的 name 统一管理互斥选项。',
    usage:
      '<m-radio-group value="{{mode}}" bind:change="onChange">\n  <m-radio name="light" label="浅色" />\n  <m-radio name="dark" label="深色" />\n</m-radio-group>',
    props: [['value / default-value', '`String`', '选中的子项名称']],
    events: [['bind:change', '`{ value: string }`', '选择变化时触发']],
  },
  {
    dir: 'collapse-item',
    title: 'CollapseItem 折叠项',
    desc: '在 Collapse 内展示标题、右侧说明及可展开的内容。name 在组内须唯一。',
    usage: '<m-collapse>\n  <m-collapse-item name="intro" title="简介">内容</m-collapse-item>\n</m-collapse>',
  },
  {
    dir: 'tabbar-item',
    title: 'TabbarItem 底栏项',
    desc: '配合 Tabbar 使用，父组件以 value 区分各个选项并派发 change。',
    usage:
      '<m-tabbar default-value="home">\n  <m-tabbar-item value="home" icon="layout-grid" label="首页" />\n</m-tabbar>',
  },
  {
    dir: 'pull-refresh',
    title: 'PullRefresh 下拉刷新',
    desc: '原生滚动与下拉刷新容器。宿主处理 refresh 后更新 loading。可通过组件实例的 scrollToTop() 平滑回顶。',
    usage:
      '<m-pull-refresh loading="{{loading}}" bind:refresh="onRefresh" bind:scroll-to-lower="onLoadMore">\n  <view>列表内容</view>\n</m-pull-refresh>',
    props: [
      ['height', '`String`', '滚动容器高度，如 `100vh`'],
      ['offset-top', '`Number`', '顶部偏移（px）'],
      ['threshold', '`Number`', '下拉刷新阈值（px）'],
      ['lower-threshold', '`Number`', '触底事件阈值（px）'],
      ['loading', '`Boolean`', '外部控制的刷新状态'],
    ],
    events: [
      ['bind:refresh', '—', '触发下拉刷新'],
      ['bind:scroll', '`{ scrollTop: number }`', '滚动时触发'],
      ['bind:scroll-to-lower', '—', '滚动到下方阈值时触发'],
    ],
  },
  {
    dir: 'page-sheet',
    title: 'PageSheet 原生层叠页抽屉',
    desc: '基于微信原生 page-container 的底部抽屉，同一页只挂载一个实例。在 close 回调中将外部 visible 设为 false。Skyline 如需底层页面缩放，可结合 wx://cupertino-modal 路由。',
    usage:
      '<m-page-sheet visible="{{visible}}" title="欢迎登录" bind:close="onClose">\n  <view>抽屉内容</view>\n</m-page-sheet>',
    events: [
      ['bind:close', '—', '点击关闭或遮罩、原生手势或返回键关闭时触发'],
      ['bind:after-leave', '—', '离场动画结束时触发'],
    ],
    cssVars: [['--m-page-sheet-bg', 'var(--m-bg-container)', '面板背景色']],
  },
  {
    dir: 'upload',
    title: 'Upload 图片选择',
    desc: '选择图片、全屏预览、删除和展示上传状态。每次最多选 20 张，宿主处理 add / remove 并更新 files。',
    usage: '<m-upload files="{{files}}" max-count="{{6}}" bind:add="onAdd" bind:remove="onRemove" />',
    props: [
      ['files', '`UploadFileItem[]`', '图片列表，支持 uploading / done / failed 状态'],
      ['max-size', '`Number`', '单文件最大字节数，0 表示不限制'],
    ],
    events: [
      ['bind:add', '`{ files: UploadFileItem[] }`', '返回通过校验的所选图片'],
      ['bind:remove', '`{ index, file }`', '请求删除对应图片'],
      ['bind:oversize', '`{ files: UploadFileItem[] }`', '返回超过大小限制的图片'],
      ['bind:error', '`{ errMsg: string }`', '选图失败时触发，主动取消除外'],
    ],
    cssVars: [
      ['--m-upload-gap', '16rpx', '网格间距'],
      ['--m-upload-radius', 'var(--m-radius-default)', '图片圆角'],
      ['--m-upload-bg', 'var(--m-bg-subtle)', '图片底色'],
    ],
  },
  {
    dir: 'swiper',
    title: 'Swiper 轮播图',
    desc: '原生轮播图，可选圆点、胶囊和数字指示器，支持露边卡片。',
    usage: '<m-swiper list="{{banners}}" indicator="fraction" previous-margin="48rpx" next-margin="48rpx" />',
    props: [
      ['list', '`(string | SwiperItem)[]`', '图片地址或含 url、title 的对象列表'],
      ['indicator', '`String`', '指示器：dots / dots-bar / fraction / none'],
    ],
    events: [
      ['bind:change', '`{ current, source }`', '切换轮播项时触发'],
      ['bind:click', '`{ index, item }`', '点击轮播图片时触发'],
    ],
    cssVars: [['--m-swiper-dot-active-color', 'var(--m-primary-color)', '激活指示器颜色']],
  },
];
COMPONENTS.push(...additionalDocs);

const groups = [
  ['全局基座', 'config-provider'],
  ['基础组件', 'button icon tag image transition'],
  ['表单组件', 'input textarea search switch checkbox checkbox-group radio radio-group stepper upload'],
  ['数据展示', 'cell cell-group badge avatar divider progress collapse collapse-item swiper'],
  ['导航组件', 'navbar tabs segmented tabbar tabbar-item back-top'],
  ['反馈组件', 'popup dialog toast action-sheet notice-bar privacy-popup page-sheet'],
  ['状态与列表', 'skeleton empty loading load-more pull-refresh'],
];

const cell = (value) =>
  String(value)
    .replace(/(?<!\\)\|/g, '\\|')
    .replace(/\r?\n/g, '<br>');
const table = (head, rows) =>
  [head, head.map(() => '---'), ...rows].map((row) => `| ${row.map(cell).join(' | ')} |`).join('\n');
const code = (value) => `\`${value}\``;
const kebab = (value) => value.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

function initializer(object, name) {
  return object?.properties?.find((property) => ts.isPropertyAssignment(property) && property.name.getText() === name)
    ?.initializer;
}

function readApi(source) {
  const tree = ts.createSourceFile('index.ts', source, ts.ScriptTarget.Latest, true);
  const registration = tree.statements.find(
    (statement) =>
      ts.isExpressionStatement(statement) &&
      ts.isCallExpression(statement.expression) &&
      statement.expression.expression.getText() === 'SuperComponent'
  );
  const spec = registration?.expression.arguments[0];
  if (!spec || !ts.isObjectLiteralExpression(spec)) throw new Error('组件需使用 SuperComponent 注册');

  const properties = initializer(spec, 'properties')?.properties ?? [];
  const props = properties.map((property) => {
    const name = kebab(property.name.getText());
    const type = initializer(property.initializer, 'type')?.getText();
    const allowedTypes = initializer(property.initializer, 'optionalTypes')?.elements?.map((element) =>
      element.getText()
    );
    let value = initializer(property.initializer, 'value');
    while (value && ts.isAsExpression(value)) value = value.expression;
    return { name, type, allowedTypes, value: value?.getText() ?? '—' };
  });
  const classes = initializer(spec, 'externalClasses')?.elements?.map((entry) => entry.text) ?? [];
  return { props, classes };
}

const propNotes = {
  'custom-style': '根节点内联样式',
  'theme-vars': '自定义 CSS 变量对象或声明串',
  disabled: '是否禁用',
  visible: '是否显示',
  'default-value': '非受控模式的初始值',
  'max-count': '最多可选图片数量',
  columns: '每行的网格列数',
  preview: '点击图片时是否全屏预览',
  deletable: '是否允许删除',
  'add-text': '添加按钮文字',
  height: '组件高度',
  radius: '组件圆角',
  interval: '自动轮播间隔（ms）',
  autoplay: '是否自动轮播',
  circular: '是否循环衔接',
  current: '当前图片索引',
  'previous-margin': '前露边宽度',
  'next-margin': '后露边宽度',
  'z-index': '层级',
  'show-handle': '是否显示拖拽指示条',
  'show-close': '是否显示关闭按钮',
  'close-on-slide-down': '是否支持下滑关闭',
  overlay: '是否显示遮罩',
  round: '是否使用圆角',
  subtitle: '副标题',
  title: '标题',
  content: '正文内容',
  'confirm-text': '确认按钮文字',
  'cancel-text': '取消按钮文字',
  'confirm-theme': '确认按钮主题：primary / danger',
  'show-cancel': '是否显示取消按钮',
  'button-layout': '按钮布局：horizontal / vertical',
  'close-on-overlay-click': '是否允许点击遮罩关闭',
  'safe-area-inset-bottom': '是否保留底部安全区',
  'pulling-text': '下拉过程提示',
  'ready-text': '达到刷新阈值时的提示',
  'refreshing-text': '刷新中提示',
  'done-text': '刷新完成提示',
  name: '项名称或标识',
  label: '显示文字',
  icon: '图标名称',
};

function describeProps(meta, props) {
  const authored = new Map(
    (meta.props ?? []).flatMap(([keys, type, description]) =>
      keys.split(' / ').map((key) => [key, { type, description }])
    )
  );
  return [...props, { name: 'custom-style', type: 'String', value: "''" }].map((prop) => {
    const hint = authored.get(prop.name);
    const detailedType = hint?.type?.slice(1, -1);
    const type = prop.allowedTypes?.length
      ? [prop.type, ...prop.allowedTypes].join(' | ')
      : prop.type === 'null' || prop.type === 'Array'
        ? detailedType || (prop.type === 'null' ? 'Any' : 'Array')
        : prop.type;
    const nullableType = prop.value === 'null' && type !== 'Any' && !type?.includes('null') ? `${type} | null` : type;
    const note = prop.name === 'theme-vars' ? propNotes[prop.name] : hint?.description || propNotes[prop.name] || '—';
    return [prop.name, nullableType ? code(nullableType) : '—', code(prop.value), note];
  });
}

const eventOverrides = {
  search: [
    ['bind:change', '`{ value }`', '输入内容变化时触发'],
    ['bind:search', '`{ value }`', '确认搜索时触发'],
    ['bind:action-click', '`{ value }`', '点击右侧动作按钮时触发'],
    ['bind:clear', '—', '清空输入时触发'],
    ['bind:cancel', '`{ value }`', '右侧按钮为“取消”时触发'],
  ],
  dialog: [
    ['bind:confirm', '`{ trigger }`', '确认时触发'],
    ['bind:cancel', '`{ trigger }`', '取消时触发'],
    ['bind:visible-change', '`{ visible, trigger }`', '请求更新显隐时触发'],
  ],
  popup: [
    ['bind:close', '`{ trigger }`', '点击遮罩请求关闭'],
    ['bind:visible-change', '`{ visible, trigger }`', '请求更新显隐时触发'],
  ],
};

async function buildComponent(meta) {
  const base = path.join(PKG_DIR, meta.dir);
  const [source, template, styles] = await Promise.all(
    ['ts', 'wxml', 'scss'].map((ext) => readFile(path.join(base, `index.${ext}`), 'utf8'))
  );
  const { props, classes } = readApi(source);
  const roots = new Set([meta.dir, ...Array.from(meta.usage.matchAll(/<m-([a-z-]+)/g), ([, dir]) => dir)]);
  const components = Object.fromEntries([...roots].map((dir) => [`m-${dir}`, `maple-weapp/${dir}/index`]));
  const slots = new Set(
    Array.from(template.matchAll(/<slot\b([^>]*)>/g), ([, attrs]) => attrs.match(/\bname="([^"]+)"/)?.[1] ?? '默认插槽')
  );
  const events = [...(eventOverrides[meta.dir] ?? meta.events ?? [])];
  const emitted = new Set(Array.from(source.matchAll(/(?:triggerEvent|\$emit)\('([^']+)'/g), ([, event]) => event));
  for (const event of emitted) {
    if (!events.some(([name]) => name.replace('bind:', '').split(' / ').includes(event))) {
      events.push([`bind:${event}`, '`e.detail`', `组件触发 ${event} 时派发`]);
    }
  }
  const cssVars = (meta.cssVars ?? []).filter(([name]) => styles.includes(name));
  const jsSplit = meta.usage.split('\n// JS:\n');
  const example =
    jsSplit.length > 1 ? `${jsSplit[0]}\n\`\`\`\n\n\`\`\`ts\n${jsSplit[1].replace(/^\/\/ /gm, '')}` : meta.usage;
  const slotText = slots.size ? `- 插槽：${[...slots].map(code).join('、')}` : '- 无插槽。';

  return [
    `# ${meta.title}`,
    '',
    meta.desc,
    '',
    '## 引入',
    '',
    '```json',
    JSON.stringify({ usingComponents: components }, null, 2),
    '```',
    '',
    '## 使用',
    '',
    '```xml',
    example,
    '```',
    '',
    '## 属性（Props）',
    '',
    table(['属性', '类型', '默认值', '说明'], describeProps(meta, props)),
    '',
    '## 事件（Events）',
    '',
    events.length ? table(['事件名', '参数', '说明'], events) : '无自定义事件。',
    '',
    '## 插槽与外部样式类',
    '',
    slotText,
    `- 外部样式类：${['m-class', ...classes].map(code).join('、')}`,
    '',
    '## External Classes',
    '',
    table(['类名', '说明'], [...new Set(['m-class', ...classes])].map((name) => [code(name), name === 'm-class' ? '根节点' : '语义区域，参见组件结构'])),
    '',
    '## CSS Variables',
    '',
    cssVars.length
      ? table(
          ['变量名', '默认值', '说明'],
          cssVars.map(([name, value, desc]) => [code(name), code(value), desc])
        )
      : '无单独列出的组件变量。',
    '',
  ].join('\n');
}

const catalog = new Map(COMPONENTS.map((entry) => [entry.dir, entry]));
const grouped = groups.flatMap(([, names]) => names.split(' '));
const directories = [];
for (const dir of await readdir(PKG_DIR, { withFileTypes: true })) {
  if (!dir.isDirectory()) continue;
  const manifest = await readFile(path.join(PKG_DIR, dir.name, 'index.json'), 'utf8').catch((error) => {
    if (error.code !== 'ENOENT') throw error;
    return '{}';
  });
  if (JSON.parse(manifest).component === true) directories.push(dir.name);
}
if (
  catalog.size !== COMPONENTS.length ||
  new Set(grouped).size !== grouped.length ||
  ![...catalog.keys(), ...grouped].every((dir) => directories.includes(dir)) ||
  !directories.every((dir) => catalog.has(dir) && grouped.includes(dir))
) {
  throw new Error(`组件文档目录与清单不一致。请检查：${directories.sort().join('、')}`);
}

const root = [
  '# maple-weapp',
  '',
  '纯原生微信小程序组件库，使用 TypeScript、语义 CSS 变量和微信原生组件。',
  '',
  '## 快速开始',
  '',
  '构建 npm 后，在宿主的 `app.wxss` 中加载主题，然后在页面 JSON 中注册组件。',
  '',
  '```css',
  '@import "./miniprogram_npm/maple-weapp/styles/tokens.wxss";',
  '```',
  '',
  '```json',
  JSON.stringify({ usingComponents: { 'm-button': 'maple-weapp/button/index' } }, null, 2),
  '```',
  '',
  `## 组件总览（${catalog.size} 个）`,
  '',
  table(
    ['分类', '组件'],
    groups.map(([group, names]) => [
      group,
      names
        .split(' ')
        .map((name) => `[${catalog.get(name).title}](./src/${name}/README.md)`)
        .join('、'),
    ])
  ),
  '',
  '运行 `npm run docs:readme` 补齐缺失文档。使用 `npm run docs:readme -- --force` 可重新生成全部文档。',
  '',
].join('\n');

const docs = await Promise.all([
  Promise.resolve(['../README.md', root]),
  ...COMPONENTS.map(async (meta) => [path.join(meta.dir, 'README.md'), await buildComponent(meta)]),
]);
let written = 0;
let skipped = 0;
for (const [file, content] of docs) {
  const output = await format(content, { parser: 'markdown', endOfLine: 'lf', singleQuote: true, printWidth: 120 });
  try {
    await writeFile(path.join(PKG_DIR, file), output, { encoding: 'utf8', flag: force ? 'w' : 'wx' });
    written++;
  } catch (error) {
    if (error.code !== 'EEXIST' || force) throw error;
    skipped++;
  }
}
process.stdout.write(`maple-weapp：写入 ${written} 份 README，保留 ${skipped} 份。\n`);
