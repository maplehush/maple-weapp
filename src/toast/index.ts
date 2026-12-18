import { SuperComponent } from '../common/super-component';
import { getNavMetrics } from '../common/utils/system';
import {
  getPortalTheme,
  subscribePortalTheme,
} from '../common/utils/theme-context';
import type { MToastOptions, MToastTheme } from './toast';

const ICON_MAP: Record<MToastTheme, string> = {
  info: 'info',
  success: 'check',
  warning: 'circle-alert',
  error: 'x',
  loading: 'loader-circle',
};

SuperComponent<
  {
    visible: boolean;
    active: boolean;
    title: string;
    description: string;
    theme: MToastTheme;
    iconName: string;
    topOffset: number;
    portalTheme: string;
    portalVarsStyle: string;
  },
  { zIndex: { type: NumberConstructor; value: number } },
  {
    show: (options: MToastOptions) => void;
    hide: () => void;
  },
  {
    _timer: ReturnType<typeof setTimeout> | null;
    _hideTimer: ReturnType<typeof setTimeout> | null;
    _unsubTheme: (() => void) | null;
    _detached: boolean;
    _generation: number;
  }
>({
  externalClasses: ['m-class-content', 'm-class-icon'],
  properties: { zIndex: { type: Number, value: 1200 } },
  data: {
    visible: false,
    active: false,
    title: '',
    description: '',
    theme: 'info',
    iconName: 'info',
    topOffset: 72,
    portalTheme: 'light',
    portalVarsStyle: '',
  },

  lifetimes: {
    attached() {
      this._detached = false;
      const m = getNavMetrics();
      const snap = getPortalTheme();
      this.setData({
        topOffset: m.totalHeight + 8,
        portalTheme: snap.theme,
        portalVarsStyle: snap.varsStyle,
      });
      this._unsubTheme = subscribePortalTheme((next) => {
        this.setData({
          portalTheme: next.theme,
          portalVarsStyle: next.varsStyle,
        });
      });
    },
    detached() {
      this._detached = true;
      this._generation = (this._generation ?? 0) + 1;
      if (this._timer) clearTimeout(this._timer);
      if (this._hideTimer) clearTimeout(this._hideTimer);
      if (this._unsubTheme) this._unsubTheme();
      this._timer = null;
      this._hideTimer = null;
      this._unsubTheme = null;
    },
  },

  methods: {
    show(options: MToastOptions) {
      if (this._detached) return;
      const generation = (this._generation = (this._generation ?? 0) + 1);
      if (this._timer) clearTimeout(this._timer);
      if (this._hideTimer) clearTimeout(this._hideTimer);

      this._timer = null;
      this._hideTimer = null;
      const theme: MToastTheme = options.type ?? 'info';
      const duration = options.duration ?? 2000;

      this.setData(
        {
          visible: true,
          title: options.message,
          description: options.description ?? '',
          theme,
          iconName: ICON_MAP[theme],
        },
        () => {
          wx.nextTick(() => {
            if (
              !this._detached &&
              generation === this._generation &&
              this.data.visible
            )
              this.setData({ active: true });
          });
        },
      );

      if (duration > 0) {
        this._timer = setTimeout(() => {
          this.hide();
        }, duration);
      }
    },

    hide() {
      if (this._detached) return;
      this._generation = (this._generation ?? 0) + 1;
      if (this._hideTimer) {
        clearTimeout(this._hideTimer);
        this._hideTimer = null;
      }
      if (this._timer) {
        clearTimeout(this._timer);
        this._timer = null;
      }
      this.setData({ active: false });
      this._hideTimer = setTimeout(() => {
        this.setData({ visible: false });
        this._hideTimer = null;
      }, 220);
    },
  },
});
