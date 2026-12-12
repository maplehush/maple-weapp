import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

interface GroupChild {
  data: { name: string };
  syncFromGroup: (checked: boolean, disabled: boolean) => void;
}

SuperComponent({
  behaviors: [controlledBehavior],

  relations: {
    '../checkbox/index': {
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
      type: Array,
      value: [] as string[],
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
      const list = Array.isArray(this.data._innerValue) ? (this.data._innerValue as string[]) : [];
      const children = (this.getRelationNodes('../checkbox/index') || []) as unknown as GroupChild[];
      children.forEach((child) => {
        if (typeof child.syncFromGroup === 'function') {
          child.syncFromGroup(list.includes(child.data.name), this.data.disabled);
        }
      });
    },

    toggleItem(name: string) {
      if (this.data.disabled) return;
      const current = Array.isArray(this.data._innerValue) ? [...(this.data._innerValue as string[])] : [];
      const idx = current.indexOf(name);
      if (idx >= 0) current.splice(idx, 1);
      else current.push(name);
      this._triggerChange(current);
    },
  },
});
