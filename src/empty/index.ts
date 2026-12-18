import { SuperComponent } from '../common/super-component';

SuperComponent<
  Record<never, never>,
  {
    icon: { type: StringConstructor; value: string };
    title: { type: StringConstructor; value: string };
    description: { type: StringConstructor; value: string };
    actionText: { type: StringConstructor; value: string };
    compact: { type: BooleanConstructor; value: boolean };
  },
  {
    onAction: () => void;
  }
>({
  externalClasses: ['m-class-icon', 'm-class-content'],
  properties: {
    icon: {
      type: String,
      value: 'sparkles',
    },
    title: {
      type: String,
      value: '暂无内容',
    },
    description: {
      type: String,
      value: '',
    },
    actionText: {
      type: String,
      value: '',
    },
    compact: {
      type: Boolean,
      value: false,
    },
  },

  methods: {
    onAction() {
      this.$emit('action', {});
    },
  },
});
