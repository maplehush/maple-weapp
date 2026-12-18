import { SuperComponent } from '../common/super-component';

interface MotionState {
  generation: number;
  target: boolean;
  detached: boolean;
  synced: boolean;
  started: boolean;
  frame?: ReturnType<typeof setTimeout>;
  finish?: ReturnType<typeof setTimeout>;
}
const states = new WeakMap<object, MotionState>();
function motionFor(instance: object): MotionState {
  let state = states.get(instance);
  if (!state) {
    state = {
      generation: 0,
      target: false,
      detached: false,
      synced: false,
      started: false,
    };
    states.set(instance, state);
  }
  return state;
}
function cancel(state: MotionState) {
  state.started = false;
  state.generation++;
  if (state.frame != null) clearTimeout(state.frame);
  if (state.finish != null) clearTimeout(state.finish);
  state.frame = undefined;
  state.finish = undefined;
}

SuperComponent({
  externalClasses: ['m-class-header', 'm-class-body'],
  relations: {
    '../collapse/index': {
      type: 'ancestor',
      unlinked() {
        this.updateExpanded(false, true);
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
    wrapperHeight: '0px',
    animating: false,
  },

  lifetimes: {
    attached() {
      motionFor(this).detached = false;
    },
    detached() {
      const state = motionFor(this);
      state.detached = true;
      cancel(state);
    },
  },
  observers: {
    name() {
      const parent = this.getRelationNodes('../collapse/index')?.[0];
      if (parent && typeof parent.syncChildren === 'function')
        parent.syncChildren();
    },
  },
  methods: {
    setExpanded(next: boolean) {
      const state = motionFor(this);
      if (state.synced && state.target === next) return;
      void this.updateExpanded(next, !state.synced);
    },

    async updateExpanded(next: boolean, immediate = false) {
      const state = motionFor(this);
      cancel(state);
      state.target = next;
      state.synced = true;
      const generation = state.generation;
      if (immediate) {
        this.setData({
          expanded: next,
          wrapperHeight: next ? 'auto' : '0px',
          animating: false,
        });
        return;
      }
      // Measure the inner content and the current animated height independently.
      const [inner, wrapper] = await Promise.all([
        this.$rect('.m-collapse-item__inner'),
        this.$rect('.m-collapse-item__wrapper'),
      ]);
      if (state.detached || state.generation !== generation) return;
      const height = inner?.height;
      if (height == null || !Number.isFinite(height)) {
        this.setData({
          expanded: next,
          wrapperHeight: next ? 'auto' : '0px',
          animating: false,
        });
        return;
      }
      const start = wrapper?.height ?? (this.data.expanded ? height : 0);
      this.setData({ animating: true, wrapperHeight: `${start}px` }, () => {
        wx.nextTick(() => {
          if (state.detached || state.generation !== generation) return;
          state.frame = setTimeout(() => {
            if (state.detached || state.generation !== generation) return;
            state.started = true;
            this.setData({
              expanded: next,
              wrapperHeight: next ? `${height}px` : '0px',
            });
            state.finish = setTimeout(() => {
              if (!state.detached && state.generation === generation)
                this.onBodyTransitionEnd();
            }, 300);
          }, 20);
        });
      });
    },

    onBodyTransitionEnd(event?: WechatMiniprogram.CustomEvent) {
      if (event && event.target.id !== event.currentTarget.id) return;
      const state = motionFor(this);
      if (
        state.detached ||
        !state.started ||
        !this.data.animating ||
        this.data.expanded !== state.target
      )
        return;
      cancel(state);
      this.setData({
        wrapperHeight: this.data.expanded ? 'auto' : '0px',
        animating: false,
      });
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
