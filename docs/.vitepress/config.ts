import { readFileSync } from 'node:fs';
import { defineConfig } from 'vitepress';
import type { DefaultTheme } from 'vitepress';

const menuPath = new URL('./components-menu.json', import.meta.url);
const componentsSidebar: DefaultTheme.SidebarItem[] = JSON.parse(readFileSync(menuPath, 'utf8'));

export default defineConfig({
  lang: 'zh-CN',
  title: 'maple-weapp',
  description: '轻量、现代、可深度定制的纯原生微信小程序 UI 组件库',
  cleanUrls: true,
  lastUpdated: true,
  vite: {
    css: {
      preprocessorOptions: {
        scss: { api: 'modern' },
      },
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#1677FF' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'maple-weapp',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/quickstart', activeMatch: '^/guide/' },
      { text: '组件', link: '/components/', activeMatch: '^/components/' },
      { text: '主题工坊', link: '/studio/', activeMatch: '^/studio/' },
    ],

    sidebar: {
      '/guide/': [
        {
          text: '开发指南',
          items: [
            { text: '快速上手', link: '/guide/quickstart' },
            { text: '主题定制', link: '/guide/theming' },
            { text: '语义样式类', link: '/guide/semantic-classes' },
            { text: '动效系统', link: '/guide/motion' },
            { text: '图标体系', link: '/guide/icons' },
            { text: '更新日志', link: '/guide/changelog' },
          ],
        },
      ],
      '/components/': [
        {
          text: '总览',
          items: [{ text: '组件总览', link: '/components/' }],
        },
        ...componentsSidebar,
      ],
    },

    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索组件、Props...', buttonAriaLabel: '搜索文档' },
          modal: {
            noResultsText: '未找到相关结果',
            resetButtonTitle: '清除搜索条件',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' },
          },
        },
      },
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/maplehush/maple-weapp' },
      { icon: 'npm', link: 'https://www.npmjs.com/package/maple-weapp' },
    ],

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026 maple-weapp · ui.maplehush.cn',
    },

    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    lastUpdatedText: '最后更新',
  },
});
