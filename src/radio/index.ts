import type { RadioGroupConfig } from '../radio-group/index';
import { SuperComponent } from '../common/super-component';

SuperComponent({
  externalClasses: ['m-class-icon', 'm-class-content'],
  relations: {
    '../radio-group/index': {
      type: 'ancestor',
      unlinked() {
        this.syncFromGroup(false, false);
      },
    },
  },

  properties: {
    icon: { type: null, value: null },
    shape: { type: null, value: null },
    name: {
      type: String,
      value: '',
    },
    label: {
      type: String,
      value: '',
    },
    disabled: {
      type: Boolean,
      value: false,
    },
  },

  data: {
    inGroup: false,
    groupIcon: 'dot',
    groupShape: 'circle',
    groupOptionType: 'default',
    groupButtonStyle: 'outline',
    groupSize: 'medium',
    groupFirst: true,
    groupLast: true,
    checked: false,
    groupDisabled: false,
  },

  observers: {
    name() {
      const group = this.getRelationNodes('../radio-group/index')?.[0];
      if (group && typeof group.syncChildren === 'function')
        group.syncChildren();
    },
  },

  methods: {
    syncFromGroup(
      checked: boolean,
      groupDisabled: boolean,
      config?: RadioGroupConfig,
    ) {
      this.setData({
        checked,
        groupDisabled,
        inGroup: Boolean(config),
        groupIcon: config?.icon ?? 'dot',
        groupShape: config?.shape ?? 'circle',
        groupOptionType: config?.optionType ?? 'default',
        groupButtonStyle: config?.buttonStyle ?? 'outline',
        groupSize: config?.size ?? 'medium',
        groupFirst: config?.first ?? true,
        groupLast: config?.last ?? true,
      });
    },

    onTap() {
      if (this.data.disabled || this.data.groupDisabled) return;
      const parents = this.getRelationNodes('../radio-group/index');
      const group = parents?.[0];
      if (group && typeof group.selectItem === 'function') {
        group.selectItem(this.data.name);
      }
    },
  },
});
