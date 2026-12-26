import generatedMenu from './components-menu.json';
import { defineConfigWithTheme } from 'vitepress';
import type { DefaultTheme } from 'vitepress';

// Default deployment: https://static.maplehush.cn/ui/weapp/; DOCS_BASE=/ builds for a dedicated domain.
const docsBasePath = (process.env.DOCS_BASE ?? '/ui/weapp/').replace(/^\/+|\/+$/g, '');
const docsBase = docsBasePath ? `/${docsBasePath}/` : '/';

const componentsSidebar: DefaultTheme.SidebarItem[] = generatedMenu;

export default defineConfigWithTheme<DefaultTheme.Config & { miniProgramQr?: string }>({
  lang: 'zh-CN',
  title: 'maple-weapp',
  description: '轻量、现代、可深度定制的纯原生微信小程序 UI 组件库',
  cleanUrls: true,
  outDir: 'dist',
  base: docsBase,
  markdown: {
    config(md) {
      // Mark API type columns by the actual header, rather than assuming a column number.
      md.core.ruler.push('maple-api-tables', (state) => {
        let typeColumn = -1;
        let column = 0;
        let inHead = false;
        for (let index = 0; index < state.tokens.length; index++) {
          const token = state.tokens[index];
          if (token.type === 'table_open') { typeColumn = -1; token.attrJoin('class', 'm-api-table'); }
          if (token.type === 'thead_open') inHead = true;
          if (token.type === 'thead_close') inHead = false;
          if (token.type === 'tr_open') column = 0;
          if (token.type === 'th_open' || token.type === 'td_open') {
            if (inHead && state.tokens[index + 1]?.content.trim() === '类型') typeColumn = column;
            if (!inHead && column === typeColumn) token.attrJoin('class', 'm-api-type');
            column++;
          }
        }
      });
      const tableOpen = md.renderer.rules.table_open;
      const tableClose = md.renderer.rules.table_close;
      md.renderer.rules.table_open = (tokens, index, options, env, self) => '<div class="m-api-table-scroll">' + (tableOpen ? tableOpen(tokens, index, options, env, self) : self.renderToken(tokens, index, options));
      md.renderer.rules.table_close = (tokens, index, options, env, self) => (tableClose ? tableClose(tokens, index, options, env, self) : self.renderToken(tokens, index, options)) + '</div>';
    },
  },
  lastUpdated: true,
  vite: {
    css: {
      preprocessorOptions: {
        scss: { api: 'modern' },
      },
    },
  },

  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${docsBase}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#1677ff' }],
  ],

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: 'maple-weapp',

    nav: [
      { text: '首页', link: '/' },
      { text: '指南', link: '/guide/quickstart', activeMatch: '^/guide/' },
      { text: '组件', link: '/components/overview', activeMatch: '^/components/' },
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
            { text: '更新日志', link: '/changelog' },
          ],
        },
      ],
      '/components/': [
        {
          text: '总览',
          items: [{ text: '组件总览', link: '/components/overview' }],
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
