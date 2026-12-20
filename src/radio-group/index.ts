import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

export interface RadioGroupConfig {
  direction: string;
  optionType: string;
  buttonStyle: string;
  size: string;
  icon: string;
  shape: string;
  first: boolean;
  last: boolean;
}
interface GroupChild {
  data: { name: string };
  syncFromGroup: (
    checked: boolean,
    disabled: boolean,
    config: RadioGroupConfig,
  ) => void;
}

SuperComponent({
  behaviors: [controlledBehavior],

  relations: {
    '../radio/index': {
      type: 'descendant',
      linked() {
        this.syncChildren();
      },
      unlinked() {
        this.syncChildren();
      },
    },
  },

  properties: {
    direction: { type: String, value: 'vertical' },
    optionType: { type: String, value: 'default' },
    buttonStyle: { type: String, value: 'outline' },
    size: { type: String, value: 'medium' },
    icon: { type: String, value: 'dot' },
    shape: { type: String, value: 'circle' },
    value: {
      type: null,
      value: null,
    },
    defaultValue: {
      type: String,
      value: '',
    },
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  observers: {
    '_innerValue, disabled, direction, optionType, buttonStyle, size, icon, shape'() {
      this.syncChildren();
    },
  },

  methods: {
    syncChildren() {
      const current = this.data._innerValue;
      const children = (this.getRelationNodes('../radio/index') ||
        []) as unknown as GroupChild[];
      children.forEach((child, index) => {
        if (typeof child.syncFromGroup === 'function') {
          child.syncFromGroup(child.data.name === current, this.data.disabled, {
            direction: this.data.direction,
            optionType: this.data.optionType,
            buttonStyle: this.data.buttonStyle,
            size: this.data.size,
            icon: this.data.icon,
            shape: this.data.shape,
            first: index === 0,
            last: index === children.length - 1,
          });
        }
      });
    },

    selectItem(name: string) {
      if (this.data.disabled) return;
      if (name === this.data._innerValue) return;
      this._triggerChange(name);
    },
  },
});
