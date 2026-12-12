import { SuperComponent } from '../common/super-component';

SuperComponent<
  Record<never, never>,
  {
    status: { type: StringConstructor; value: string };
    loadingText: { type: StringConstructor; value: string };
    nomoreText: { type: StringConstructor; value: string };
    errorText: { type: StringConstructor; value: string };
  },
  {
    onRetry: () => void;
  }
>({
  properties: {
    /** idle | loading | nomore | error */
    status: {
      type: String,
      value: 'idle',
    },
    loadingText: {
      type: String,
      value: '正在加载更多...',
    },
    nomoreText: {
      type: String,
      value: '已经到底啦',
    },
    errorText: {
      type: String,
      value: '加载失败，轻触重试',
    },
  },

  methods: {
    onRetry() {
      if (this.data.status !== 'error') return;
      this.$emit('retry', {});
    },
  },
});
