<script setup lang="ts">
import { withBase } from 'vitepress';
import AvatarGroupDemo from './AvatarGroupDemo.vue';
</script>
<template>
  <h3 class="m-demo-section-title">图片、文字与形状</h3>
  <div class="mp-card avatar-row">
    <img
      class="avatar"
      :src="withBase('/images/demos/avatar-1.jpg')"
      alt="圆形图片头像"
    /><img
      class="avatar round"
      :src="withBase('/images/demos/avatar-2.jpg')"
      alt="圆角图片头像"
    /><span class="avatar text" role="img" aria-label="文字头像 M">M</span>
  </div>
  <AvatarGroupDemo />
</template>
<style scoped>
.avatar-row {
  display: flex;
  align-items: center;
  gap: 20px;
}
.avatar {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  object-fit: cover;
}
.avatar.round {
  border-radius: 10px;
}
.avatar.text {
  display: grid;
  place-items: center;
  background: var(--m-primary-color);
  color: white;
  font-size: 18px;
  font-weight: 600;
}
</style>
