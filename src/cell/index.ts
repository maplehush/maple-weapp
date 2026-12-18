import { SuperComponent } from '../common/super-component';

SuperComponent({
  externalClasses: ['m-class-header', 'm-class-content', 'm-class-icon'],
  properties: {
    title: { type: String, value: '' },
    description: { type: String, value: '' },
    value: { type: String, value: '' },
    icon: { type: String, value: '' },
    isLink: { type: Boolean, value: false },
  },
  methods: {
    onClick() {
      this.$emit('click', { title: this.data.title });
    },
  },
});
