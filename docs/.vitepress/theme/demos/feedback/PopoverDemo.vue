<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import {
  POPOVER_PLACEMENTS,
  popoverPosition,
} from "../../../../../src/common/utils/popover";
const placement = ref("top"),
  theme = ref("dark"),
  visible = ref(false),
  menu = ref(false),
  arrow = ref(true),
  message = ref(""),
  trigger = ref<HTMLElement>(),
  bubble = ref<HTMLElement>(),
  position = ref({ left: 0, top: 0 }),
  positioned = ref(false);
const actions = [
  { text: "收藏", icon: "heart", value: "favorite" },
  { text: "分享", icon: "share-2", value: "share" },
  { text: "禁用操作", icon: "lock", disabled: true },
];
let version = 0;
watch([visible, placement, theme, menu], async () => {
  const request = ++version;
  positioned.value = false;
  if (!visible.value) return;
  await nextTick();
  if (request !== version || !trigger.value || !bubble.value) return;
  const a = trigger.value,
    b = bubble.value;
  position.value = popoverPosition(
    placement.value,
    { width: a.offsetWidth, height: a.offsetHeight },
    { width: b.offsetWidth, height: b.offsetHeight },
  );
  positioned.value = true;
});
const style = computed(() => ({
  right: "auto",
  bottom: "auto",
  transform: "none",
  left: position.value.left + "px",
  top: position.value.top + "px",
  visibility: positioned.value ? ("visible" as const) : ("hidden" as const),
}));
function select(text: string) {
  message.value = text;
  visible.value = false;
}
</script>
<template>
  <h3 class="mp-sec">12 方位与深浅主题</h3>
  <label class="mp-cell"
    ><span>弹出方位</span
    ><select v-model="placement" aria-label="弹出方位">
      <option v-for="p in POPOVER_PLACEMENTS" :key="p">{{ p }}</option>
    </select></label
  >
  <label class="mp-cell"
    ><span>浅色主题</span
    ><input
      type="checkbox"
      :checked="theme === 'light'"
      @change="theme = theme === 'light' ? 'dark' : 'light'" /></label
  ><label class="mp-cell"
    ><span>显示箭头</span><input v-model="arrow" type="checkbox" /></label
  ><label class="mp-cell"
    ><span>操作菜单</span><input v-model="menu" type="checkbox"
  /></label>
  <div class="popover-stage">
    <button
      v-if="visible"
      class="popover-backdrop"
      type="button"
      aria-label="关闭气泡"
      @click="visible = false"
    />
    <div class="m-popover" @keydown.esc="visible = false">
      <button
        ref="trigger"
        type="button"
        class="mp-btn mp-btn--primary"
        :aria-expanded="visible"
        @click="visible = !visible"
      >
        {{ menu ? "操作菜单" : "点击气泡" }}
      </button>
      <div
        v-if="visible"
        ref="bubble"
        class="m-popover__bubble"
        :class="[
          `m-popover__bubble--${placement}`,
          `m-popover__bubble--${theme}`,
        ]"
        :style="style"
        :role="menu ? 'menu' : 'tooltip'"
      >
        <i v-if="arrow" class="m-popover__arrow" /><template v-if="menu"
          ><button
            v-for="action in actions"
            :key="action.text"
            type="button"
            class="m-popover__action"
            role="menuitem"
            :disabled="action.disabled"
            @click="select(action.text)"
          >
            <i
              :class="['m-icon-glyph', 'm-icon-' + action.icon]"
              aria-hidden="true"
            /><span>{{ action.text }}</span>
          </button></template
        >
        <p v-else class="m-popover__text">
          {{ theme === "light" ? "浅色气泡" : "深色气泡" }}
        </p>
      </div>
    </div>
  </div>
  <p class="popover-result">{{ message }}</p>
</template>

<style scoped lang="scss">
.m-popover {
  position: relative;
  display: inline-flex;

  &__backdrop {
    position: absolute;
    inset: 0;
    z-index: 998;
  }

  &__trigger {
    display: inline-flex;
  }

  &__bubble {
    position: absolute;
    z-index: 999;
    border-radius: 8px;
    white-space: nowrap;
    box-shadow: 0 6px 16px rgb(0 0 0 / 16%);

    &--dark {
      background-color: #1d2129;
      color: #ffffff;

      .m-popover__arrow {
        background-color: #1d2129;
      }

      .m-popover__action {
        border-bottom-color: rgb(255 255 255 / 12%);
      }
    }

    &--light {
      background-color: var(--m-bg-container);
      color: var(--m-text-primary);
      border: 1px solid var(--m-border-color);

      .m-popover__arrow {
        background-color: var(--m-bg-container);
      }

      .m-popover__action {
        border-bottom-color: var(--m-border-color);
      }
    }

    /* 12 方位定位 */
    &--top {
      bottom: calc(100% + 9px);
      left: 50%;
      transform: translateX(-50%);

      .m-popover__arrow {
        bottom: -4px;
        left: 50%;
        transform: translateX(-50%) rotate(45deg);
      }
    }

    &--top-start {
      bottom: calc(100% + 9px);
      left: 0;

      .m-popover__arrow {
        bottom: -4px;
        left: 14px;
        transform: rotate(45deg);
      }
    }

    &--top-end {
      bottom: calc(100% + 9px);
      right: 0;

      .m-popover__arrow {
        bottom: -4px;
        right: 14px;
        transform: rotate(45deg);
      }
    }

    &--bottom {
      top: calc(100% + 9px);
      left: 50%;
      transform: translateX(-50%);

      .m-popover__arrow {
        top: -4px;
        left: 50%;
        transform: translateX(-50%) rotate(45deg);
      }
    }

    &--bottom-start {
      top: calc(100% + 9px);
      left: 0;

      .m-popover__arrow {
        top: -4px;
        left: 14px;
        transform: rotate(45deg);
      }
    }

    &--bottom-end {
      top: calc(100% + 9px);
      right: 0;

      .m-popover__arrow {
        top: -4px;
        right: 14px;
        transform: rotate(45deg);
      }
    }

    &--left {
      right: calc(100% + 9px);
      top: 50%;
      transform: translateY(-50%);

      .m-popover__arrow {
        right: -4px;
        top: 50%;
        transform: translateY(-50%) rotate(45deg);
      }
    }

    &--right {
      left: calc(100% + 9px);
      top: 50%;
      transform: translateY(-50%);

      .m-popover__arrow {
        left: -4px;
        top: 50%;
        transform: translateY(-50%) rotate(45deg);
      }
    }
  }

  &__arrow {
    position: absolute;
    width: 8px;
    height: 8px;
    pointer-events: none;
  }

  &__text {
    padding: 8px 12px;
    font-size: 13px;
    line-height: 1.4;
  }

  &__actions {
    min-width: 110px;
    padding: 2px 0;
  }

  &__action {
    height: 40px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 13px;
    border-bottom: 1px solid transparent;

    &:last-child {
      border-bottom: none;
    }

    &--disabled {
      opacity: 0.4;
    }
  }
}

.m-popover__bubble--left-start {
  right: calc(100% + 9px);
  top: 0;
  .m-popover__arrow {
    right: -4px;
    top: 10px;
    transform: rotate(45deg);
  }
}
.m-popover__bubble--left-end {
  right: calc(100% + 9px);
  bottom: 0;
  .m-popover__arrow {
    right: -4px;
    bottom: 10px;
    transform: rotate(45deg);
  }
}
.m-popover__bubble--right-start {
  left: calc(100% + 9px);
  top: 0;
  .m-popover__arrow {
    left: -4px;
    top: 10px;
    transform: rotate(45deg);
  }
}
.m-popover__bubble--right-end {
  left: calc(100% + 9px);
  bottom: 0;
  .m-popover__arrow {
    left: -4px;
    bottom: 10px;
    transform: rotate(45deg);
  }
}

.popover-stage {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 250px;
}
.popover-backdrop {
  position: absolute;
  inset: 0;
  z-index: 45;
  width: 100%;
  height: 100%;
}
.m-popover__bubble {
  z-index: 47;
}
.m-popover__action {
  width: 100%;
  text-align: left;
}
.m-popover__action:disabled {
  opacity: 0.4;
}
.popover-result {
  font-size: 12px;
  color: var(--m-text-secondary);
}
.m-popover__bubble {
  transform: none;
}
</style>
