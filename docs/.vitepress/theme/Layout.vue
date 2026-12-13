<script setup lang="ts">
import { useData } from 'vitepress';
import DefaultTheme from 'vitepress/theme';
import { computed, onMounted, onUnmounted, ref, watch } from 'vue';

import PhonePreview from './components/PhonePreview.vue';

const { Layout } = DefaultTheme;
const { frontmatter } = useData();
const demoId = computed(() => (typeof frontmatter.value.demoId === 'string' ? frontmatter.value.demoId : ''));
const title = computed(() => (typeof frontmatter.value.title === 'string' ? frontmatter.value.title : demoId.value));
const narrow = ref(false);
const drawer = ref<HTMLDialogElement>();
const drawerOpen = ref(false);
let viewport: MediaQueryList | undefined;

function syncViewport() {
  narrow.value = viewport?.matches ?? false;
}

onMounted(() => {
  viewport = window.matchMedia('(width < 1280px)');
  syncViewport();
  viewport.addEventListener('change', syncViewport);
});
onUnmounted(() => viewport?.removeEventListener('change', syncViewport));

watch([demoId, narrow], () => {
  drawer.value?.close();
  drawerOpen.value = false;
});

function openDrawer() {
  drawer.value?.showModal();
  drawerOpen.value = true;
}
</script>

<template>
  <div :class="{ 'mp-doc-with-preview': demoId }">
    <Layout>
      <template #aside-top>
        <PhonePreview v-if="demoId && !narrow" :key="demoId" :demo-id="demoId" :title="title" />
      </template>
    </Layout>

    <template v-if="demoId && narrow">
      <button class="mp-float-trigger" type="button" aria-haspopup="dialog" @click="openDrawer">预览效果</button>
      <dialog
        ref="drawer"
        class="mp-preview-drawer"
        aria-label="组件预览"
        @close="drawerOpen = false"
        @click.self="drawer?.close()"
      >
        <div class="mp-drawer-panel">
          <div class="mp-drawer-heading">
            <h2>组件预览</h2>
            <button type="button" class="mp-close-button" autofocus aria-label="关闭预览" @click="drawer?.close()">
              <span class="m-icon-glyph m-icon-x" aria-hidden="true" />
            </button>
          </div>
          <PhonePreview v-if="drawerOpen" :key="demoId" :demo-id="demoId" :title="title" />
        </div>
      </dialog>
    </template>
  </div>
</template>
