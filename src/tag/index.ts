import { SuperComponent } from '../common/super-component';

export type TagTheme = 'default' | 'primary' | 'success' | 'warning' | 'danger';
export type TagVariant = 'light' | 'dark' | 'outline';
export type TagSize = 'small' | 'medium' | 'large';
export type TagShape = 'square' | 'round';

SuperComponent({
  properties: {
    theme: {
      type: String,
      value: 'default' as TagTheme,
    },
    variant: {
      type: String,
      value: 'light' as TagVariant,
    },
    size: {
      type: String,
      value: 'medium' as TagSize,
    },
    shape: {
      type: String,
      value: 'square' as TagShape,
    },
    closable: {
      type: Boolean,
      value: false,
    },
  },

  methods: {
    onTap() {
      this.triggerEvent('click');
    },
    onClose() {
      this.triggerEvent('close');
    },
  },
});
