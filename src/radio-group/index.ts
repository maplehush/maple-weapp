import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

interface GroupChild {
  data: { name: string };
  syncFromGroup: (checked: boolean, disabled: boolean) => void;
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
    '_innerValue, disabled'() {
      this.syncChildren();
    },
  },

  methods: {
    syncChildren() {
      const current = this.data._innerValue;
      const children = (this.getRelationNodes('../radio/index') || []) as unknown as GroupChild[];
      children.forEach((child) => {
        if (typeof child.syncFromGroup === 'function') {
          child.syncFromGroup(child.data.name === current, this.data.disabled);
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
