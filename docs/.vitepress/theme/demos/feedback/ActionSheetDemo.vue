<script setup lang="ts">
import { useDemoOverlay } from "./use-demo-overlay";
import { computed, ref } from "vue";

interface SheetAction {
  name: string;
  subname?: string;
  danger?: boolean;
  disabled?: boolean;
}

type SheetKind = "basic" | "desc" | "status";

const visible = ref(false);
const kind = ref<SheetKind>("basic");
const lastLog = ref("点击下方按钮体验动作面板");

const description = computed(() =>
  kind.value === "desc" ? "请选择对该条目执行的操作，危险操作需谨慎确认" : "",
);

const actions = computed<SheetAction[]>(() => {
  if (kind.value === "status") {
    return [
      { name: "设为置顶", subname: "在列表顶部固定展示" },
      { name: "暂不可用选项", disabled: true },
      { name: "删除此项", danger: true },
    ];
  }
  return [
    { name: "复制链接" },
    { name: "保存到相册", subname: "原图无损导出" },
    { name: "举报内容", danger: true },
  ];
});

function open(next: SheetKind) {
  kind.value = next;
  visible.value = true;
}

function onSelect(item: SheetAction) {
  if (!visible.value || item.disabled) return;
  visible.value = false;
  lastLog.value = `已选择：「${item.name}」`;
}

function onCancel() {
  if (!visible.value) return;
  visible.value = false;
  lastLog.value = "已取消选择";
}

const { screen, panel, afterLeave, onKeydown } = useDemoOverlay(
  visible,
  onCancel,
);
</script>

<template>
  <div class="m-demo-page">
    <div class="m-demo-status">{{ lastLog }}</div>

    <div class="m-demo-section">
      <div class="m-demo-title">动作面板形态</div>
      <button type="button" class="m-demo-cell" @click="open('basic')">
        <span>基础菜单（含副标题与警示项）</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('desc')">
        <span>带顶部描述信息</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
      <button type="button" class="m-demo-cell" @click="open('status')">
        <span>包含禁用态与危险操作</span>
        <span class="m-demo-arrow" aria-hidden="true">›</span>
      </button>
    </div>

    <Teleport v-if="screen" :to="screen">
      <Transition name="m-fade">
        <div v-if="visible" class="m-h5-mask" @click="onCancel" />
      </Transition>

      <Transition name="m-slide-up" @after-leave="afterLeave">
        <div
          v-if="visible"
          class="m-h5-actionsheet"
          ref="panel"
          role="dialog"
          aria-label="动作面板"
          tabindex="-1"
          @keydown="onKeydown"
        >
          <div v-if="description" class="m-h5-actionsheet__desc">
            {{ description }}
          </div>

          <button
            v-for="item in actions"
            :key="item.name"
            class="m-h5-actionsheet__item"
            :disabled="item.disabled"
            :class="{
              'is-danger': item.danger,
              'is-disabled': item.disabled,
            }"
            @click="onSelect(item)"
          >
            <span class="m-h5-actionsheet__name">{{ item.name }}</span>
            <span v-if="item.subname" class="m-h5-actionsheet__sub">{{
              item.subname
            }}</span>
          </button>

          <div class="m-h5-actionsheet__gap" />
          <button
            type="button"
            class="m-h5-actionsheet__cancel"
            @click="onCancel"
          >
            取消
          </button>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
