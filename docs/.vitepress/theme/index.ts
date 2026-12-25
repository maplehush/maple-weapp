import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';
import DemoSwitch from './components/DemoSwitch.vue';
import Layout from './components/Layout.vue';
import HomeView from './components/HomeView.vue';
import ComponentOverview from './components/ComponentOverview.vue';
import DemoCard from './components/DemoCard.vue';
import ThemeStudio from './components/ThemeStudio.vue';
import './custom.css';
import './styles/custom.css';
import './styles/demo-bridge.scss';
import './styles/phone-preview.css';
import './styles/demo-overlays.css';
import './styles/demo-card.css';
import './styles/home-search.css';
import './styles/phase1.css';

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('DemoSwitch', DemoSwitch);
    app.component('ThemeStudio', ThemeStudio);
    app.component('DemoCard', DemoCard);
    app.component('HomeView', HomeView);
    app.component('ComponentOverview', ComponentOverview);
  },
} satisfies Theme;
