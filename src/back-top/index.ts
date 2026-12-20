import { SuperComponent } from '../common/super-component';

export type BackTopTheme = 'round' | 'half-round' | 'primary' | 'default' | 'light';

SuperComponent({
  externalClasses: ['m-class-icon'],
  properties: {
    visible: { type: null, value: null },
    scrollTop: { type: null, value: null },
    visibilityHeight: { type: Number, value: 240 },
    shape: { type: String, value: '' },
    theme: { type: String, value: 'primary' as BackTopTheme },
    text: { type: String, value: '' },
    icon: { type: String, value: 'arrow-up' },
    transition: { type: String, value: 'zoom' },
    duration: { type: Number, value: 300 },
    fixed: { type: Boolean, value: true },
    autoScroll: { type: Boolean, value: true },
    right: { type: String, value: '32rpx' },
    bottom: { type: String, value: '140rpx' },
    zIndex: { type: Number, value: 90 },
  },
  data: { resolvedVisible: true },
  observers: {
    'visible, scrollTop, visibilityHeight'() {
      const { visible, scrollTop, visibilityHeight } = this.data;
      const next =
        visible != null
          ? Boolean(visible)
          : scrollTop == null
            ? true
            : Number(scrollTop) >= visibilityHeight;
      if (next !== this.data.resolvedVisible)
        this.setData({ resolvedVisible: next });
    },
  },
  methods: {
    onTap() {
      if (!this.data.resolvedVisible) return;
      this.$emit('click');
      if (this.data.autoScroll && this.data.fixed) {
        wx.pageScrollTo({
          scrollTop: 0,
          duration: this.data.duration,
          fail: () => {},
        });
      }
      this.$emit('to-top');
    },
  },
});
