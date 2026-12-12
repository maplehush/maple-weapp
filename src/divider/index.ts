import { SuperComponent } from '../common/super-component';

export type DividerAlign = 'left' | 'center' | 'right';

SuperComponent({
  properties: {
    content: {
      type: String,
      value: '',
    },
    align: {
      type: String,
      value: 'center' as DividerAlign,
    },
    dashed: {
      type: Boolean,
      value: false,
    },
  },
});
