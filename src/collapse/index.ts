import { controlledBehavior } from '../common/behaviors/controlled';
import { SuperComponent } from '../common/super-component';

SuperComponent({
  behaviors: [controlledBehavior],

  relations: {
    '../collapse-item/index': {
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
      type: null,
      value: [] as string[],
    },
    /** 手风琴模式：每次仅展开一项 */
    accordion: {
      type: Boolean,
      value: false,
    },
  },

  observers: {
    '_innerValue, accordion'() {
      this.syncChildren();
    },
  },

  methods: {
    syncChildren() {
      const val = this.data._innerValue;
      const children = this.getRelationNodes('../collapse-item/index') || [];
      children.forEach((child) => {
        if (typeof child.setExpanded === 'function') {
          const name = (child.data as { name?: string }).name || '';
          const expanded = this.data.accordion ? val === name : Array.isArray(val) && val.includes(name);
          child.setExpanded(expanded);
        }
      });
    },

    toggleItem(name: string) {
      if (this.data.accordion) {
        const next = this.data._innerValue === name ? '' : name;
        this._triggerChange(next);
        return;
      }

      const list = Array.isArray(this.data._innerValue) ? [...(this.data._innerValue as string[])] : [];
      const idx = list.indexOf(name);
      if (idx >= 0) list.splice(idx, 1);
      else list.push(name);
      this._triggerChange(list);
    },
  },
});
