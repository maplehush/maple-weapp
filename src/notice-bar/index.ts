import { SuperComponent } from '../common/super-component';

export type NoticeBarTheme =
  'info' | 'warning' | 'danger' | 'success' | 'primary' | 'error' | 'default';

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-icon'],
  properties: {
    content: {
      type: String,
      value: '',
    },
    theme: {
      type: String,
      value: 'info' as NoticeBarTheme,
    },
    prefixIcon: {
      type: String,
      value: 'info',
    },
    closable: {
      type: Boolean,
      value: false,
    },
    isLink: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    closed: false,
  },

  methods: {
    onTap() {
      if (this.data.closed) return;
      this.triggerEvent('click');
    },
    onClose() {
      if (this.data.closed || !this.data.closable) return;
      this.setData({ closed: true });
      this.triggerEvent('close');
    },
  },
});
