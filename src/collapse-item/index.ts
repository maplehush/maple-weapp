import { SuperComponent } from '../common/super-component';

SuperComponent({
  relations: {
    '../collapse/index': {
      type: 'ancestor',
      unlinked() {
        this.setData({ expanded: false });
      },
    },
  },

  properties: {
    name: {
      type: String,
      value: '',
    },
    title: {
      type: String,
      value: '',
    },
    value: {
      type: String,
      value: '',
    },
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    expanded: false,
  },

  observers: {
    name() {
      const parent = this.getRelationNodes('../collapse/index')?.[0];
      if (parent && typeof parent.syncChildren === 'function') parent.syncChildren();
    },
  },
  methods: {
    setExpanded(expanded: boolean) {
      if (expanded !== this.data.expanded) {
        this.setData({ expanded });
      }
    },

    onToggle() {
      if (this.data.disabled) return;
      const parents = this.getRelationNodes('../collapse/index');
      const parent = parents?.[0];
      if (parent && typeof parent.toggleItem === 'function') {
        parent.toggleItem(this.data.name);
      }
    },
  },
});
