import { SuperComponent } from '../common/super-component';
import { type MThemeMode, updatePortalTheme } from '../common/utils/theme-context';
import { buildThemeVarsStyle } from '../common/utils/validator';

SuperComponent({
  properties: {
    theme: {
      type: String,
      value: 'light',
    },
    themeVars: {
      type: String,
      optionalTypes: [Object],
      value: '',
    },
  },

  data: {
    varsStyle: '',
  },

  observers: {
    'theme, themeVars'(theme: string, themeVars: string | Record<string, string | number> | null) {
      this.syncTheme(theme, themeVars);
    },
  },

  lifetimes: {
    attached() {
      this.syncTheme(this.data.theme, this.data.themeVars);
    },
  },

  pageLifetimes: {
    show() {
      this.syncTheme(this.data.theme, this.data.themeVars);
    },
  },

  methods: {
    syncTheme(theme: string, themeVars: string | Record<string, string | number> | null) {
      const mode: MThemeMode = theme === 'dark' ? 'dark' : 'light';
      const varsStyle = typeof themeVars === 'string' ? themeVars : buildThemeVarsStyle(themeVars);
      if (typeof themeVars !== 'string' && varsStyle !== this.data.varsStyle) {
        this.setData({ varsStyle });
      }
      updatePortalTheme({ theme: mode, varsStyle });
    },
  },
});
