import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import Layout from './Layout.vue';
import ThemeStudio from './components/ThemeStudio.vue';
import './custom.css';
import './styles/demo-bridge.scss';
import './styles/phone-preview.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('ThemeStudio', ThemeStudio);
  },
} satisfies Theme;
