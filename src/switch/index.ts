import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

export type SwitchSize = 'small' | 'medium' | 'large';

SuperComponent({
  behaviors: [controlledBehavior],

  externalClasses: ['m-class-active'],

  properties: {
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: Boolean,
      value: false,
    },
    disabled: {
      type: Boolean,
      value: false,
    },
    loading: {
      type: Boolean,
      value: false,
    },
    size: {
      type: String,
      value: 'medium' as SwitchSize,
    },
  },

  methods: {
    onTap() {
      if (this.data.disabled || this.data.loading) return;
      const next = !this.data._innerValue;
      this._triggerChange(next);
    },
  },
});
