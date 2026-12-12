import { SuperComponent } from '../common/super-component';
import { addUnit, isImagePath } from '../common/utils/validator';

function toMaskImage(src: string): string {
  // Base64 不含 CSS URL 的分隔字符，直接传给微信 WebView。
  if (/^data:image\/svg\+xml;base64,[A-Za-z0-9+/]+={0,2}$/.test(src)) return `url(${src})`;

  // 普通路径仍兼容空格、括号及单引号。
  const escaped = src.replace(/['\\\n\r\f]/g, (character) => `\\${character.charCodeAt(0).toString(16)} `);
  return `url('${escaped}')`;
}

SuperComponent({
  options: {
    // 允许外部业务自定义 Iconfont 类（如 biz-icon-xxx）穿透生效，同时不向外泄露组件内部样式
    styleIsolation: 'apply-shared',
  },

  properties: {
    name: {
      type: String,
      value: '',
    },
    size: {
      type: null,
      value: '32rpx',
    },
    color: {
      type: String,
      value: '',
    },
    spin: {
      type: Boolean,
      value: false,
    },
    /** 外部自定义字体前缀，默认 m-icon */
    prefix: {
      type: String,
      value: 'm-icon',
    },
    /** 当 name 为单色 SVG 路径时，开启后通过 CSS mask 跟随 color / 主题色变色 */
    mask: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    isImg: false,
    maskImage: '',
    computedSize: '32rpx',
  },

  observers: {
    'name, mask'(name: string, mask: boolean) {
      const isImg = typeof name === 'string' && isImagePath(name);
      const maskImage = isImg && mask ? toMaskImage(name) : '';
      if (isImg !== this.data.isImg || maskImage !== this.data.maskImage) {
        this.setData({ isImg, maskImage });
      }
    },
    size(val: string | number) {
      this.setData({ computedSize: addUnit(val) || '32rpx' });
    },
  },

  methods: {
    onTap() {
      this.triggerEvent('tap');
    },
  },
});
