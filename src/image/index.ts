import { SuperComponent } from '../common/super-component';
import { addUnit } from '../common/utils/validator';

SuperComponent({
  properties: {
    src: {
      type: String,
      value: '',
    },
    mode: {
      type: String,
      value: 'aspectFill',
    },
    lazyLoad: {
      type: Boolean,
      value: true,
    },
    radius: {
      type: null,
      value: '',
    },
    /** 占位模式：mesh（三色弥散流光）| none */
    placeholder: {
      type: String,
      value: 'mesh',
    },
  },

  data: {
    loaded: false,
    failed: false,
    computedRadius: '',
  },

  observers: {
    src() {
      this.setData({ loaded: false, failed: false });
    },
    radius(val: string | number) {
      this.setData({ computedRadius: addUnit(val) });
    },
  },

  methods: {
    onLoad(e: WechatMiniprogram.ImageLoad) {
      this.setData({ loaded: true, failed: false });
      this.triggerEvent('load', e.detail);
    },
    onError(e: WechatMiniprogram.ImageError) {
      this.setData({ loaded: true, failed: true });
      this.triggerEvent('error', e.detail);
    },
  },
});
