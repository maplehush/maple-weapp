<script setup lang="ts">
defineProps<{ dark?: boolean; background?: string }>();
</script>
<template>
  <div
    class="demo-nav-frame"
    :class="{ 'demo-nav-frame--dark': dark }"
    :style="{ background }"
  >
    <div class="demo-nav-frame__status" aria-hidden="true">
      <span>09:41</span><span>5G · 100%</span>
    </div>
    <div class="demo-nav-frame__stage">
      <slot />
      <div class="demo-nav-frame__capsule" aria-hidden="true">
        <div class="demo-nav-frame__dots">
          <div class="demo-nav-frame__dot" />
          <div class="demo-nav-frame__dot demo-nav-frame__dot--lg" />
          <div class="demo-nav-frame__dot" />
        </div>
        <div class="demo-nav-frame__sep" />
        <div class="demo-nav-frame__target">
          <div class="demo-nav-frame__target-core" />
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.demo-nav-frame {
  border-radius: 0;
  overflow: hidden;
  border-left: none;
  border-right: none;
  margin: 0 -16px;
  border-top: 1px solid var(--m-border-color);
  border-bottom: 1px solid var(--m-border-color);
  background-color: var(--m-bg-container);

  &__status {
    height: 22px;
    padding: 0 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 600;
    color: var(--m-text-secondary);
  }

  &__stage {
    position: relative;
  }

  &__capsule {
    position: absolute;
    right: 8px;
    bottom: 6px;
    width: 87px;
    height: 32px;
    border-radius: 999px;
    border: 1px solid rgb(0 0 0 / 10%);
    background-color: rgb(255 255 255 / 72%);
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    pointer-events: none;
    z-index: 10;
  }

  &__dots {
    display: flex;
    align-items: center;
    gap: 3px;
  }

  &__dot {
    width: 3.5px;
    height: 3.5px;
    border-radius: 50%;
    background-color: #18181b;

    &--lg {
      width: 5px;
      height: 5px;
    }
  }

  &__sep {
    width: 1px;
    height: 15px;
    background-color: rgb(0 0 0 / 14%);
  }

  &__target {
    width: 15px;
    height: 15px;
    border-radius: 50%;
    border: 1.5px solid #18181b;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  &__target-core {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background-color: #18181b;
  }

  &--dark {
    border-color: transparent;

    .demo-nav-frame__status {
      color: rgb(255 255 255 / 90%);
    }

    .demo-nav-frame__capsule {
      border-color: rgb(255 255 255 / 26%);
      background-color: rgb(0 0 0 / 24%);
    }

    .demo-nav-frame__dot,
    .demo-nav-frame__target-core {
      background-color: #ffffff;
    }

    .demo-nav-frame__sep {
      background-color: rgb(255 255 255 / 28%);
    }

    .demo-nav-frame__target {
      border-color: #ffffff;
    }
  }
}
</style>
