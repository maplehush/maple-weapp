import { SuperComponent } from '../common/super-component';

export type TagColor =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'blue'
  | 'cyan'
  | 'green'
  | 'orange'
  | 'red'
  | 'purple'
  | 'magenta';
export type TagVariant = 'outlined' | 'filled' | 'solid';
export type TagSize = 'small' | 'medium' | 'large';
export type TagShape = 'square' | 'round';

SuperComponent({
  externalClasses: ['m-class-content', 'm-class-icon'],
  properties: {
    icon: { type: String, value: '' },
    color: { type: String, value: 'default' as TagColor },
    variant: {
      type: String,
      value: 'outlined' as TagVariant,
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
