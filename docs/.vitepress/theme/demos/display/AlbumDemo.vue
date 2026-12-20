<script setup lang="ts">
import { computed, inject, nextTick, ref } from "vue";
import { withBase } from "vitepress";
import { albumLayout } from "../../../../../src/common/utils/album";
import { demoScreenKey } from "../context";
const screen = inject(demoScreenKey),
  preview = ref(true),
  four = ref(true),
  column = ref(3),
  max = ref(9),
  broken = ref(false),
  active = ref(-1),
  selected = ref(0),
  panel = ref<HTMLElement>();
const pictures = [
  withBase("/images/stroll-fab.png"),
  withBase("/images/share-cover.png"),
];
const photos = Array.from({ length: 12 }, (_, i) => ({
  url: pictures[i % 2],
  thumb: pictures[i % 2],
}));
const counts = [1, 4, 9, 12],
  titles = ["单图自适应", "四图田字格", "九宫格", "十二图折叠 +3"];
const layouts = computed(() =>
  counts.map((count) =>
    albumLayout(photos.slice(0, count), column.value, max.value, four.value),
  ),
);
const failures = ref(new Set<string>()),
  ratios = ref<Record<number, string>>({});
function fail(key: string) {
  failures.value = new Set([...failures.value, key]);
}
async function open(group: number, index: number) {
  if (!preview.value) return;
  active.value = group;
  selected.value = index;
  await nextTick();
  panel.value?.focus();
}
function close() {
  active.value = -1;
}
function move(delta: number) {
  const total = counts[active.value];
  selected.value = (selected.value + delta + total) % total;
}
function loaded(e: Event, group: number) {
  const image = e.target as HTMLImageElement;
  if (image.naturalWidth && image.naturalHeight)
    ratios.value[group] = `${image.naturalWidth}/${image.naturalHeight}`;
}
</script>
<template>
  <div class="album-controls">
    <label><input v-model="preview" type="checkbox" />点击预览</label
    ><label><input v-model="four" type="checkbox" />四图田字格</label
    ><label
      >列数<select v-model.number="column" aria-label="列数">
        <option :value="2">2</option>
        <option :value="3">3</option>
        <option :value="4">4</option>
      </select></label
    ><label
      >最大张数<input
        v-model.number="max"
        aria-label="最大张数"
        type="number"
        min="1"
        max="12" /></label
    ><label><input v-model="broken" type="checkbox" />模拟首图失败</label>
  </div>
  <section v-for="(model, group) in layouts" :key="group">
    <h3 class="mp-sec">{{ titles[group] }}</h3>
    <div class="m-album">
      <button
        v-if="model.isSingle"
        type="button"
        class="m-album__single"
        aria-label="预览单图"
        :style="{
          aspectRatio: ratios[group] || '4/3',
          maxWidth: '240px',
          maxHeight: '240px',
        }"
        @click="open(group, 0)"
      >
        <span
          v-if="broken || failures.has(model.displayList[0].key)"
          class="m-album__fallback"
          ><i
            class="m-icon-glyph m-icon-image"
            aria-label="图片加载失败" /></span
        ><img
          v-else
          class="m-album__single-img"
          :src="model.displayList[0].thumb"
          alt="单图示例"
          @load="(e) => loaded(e, group)"
          @error="fail(model.displayList[0].key)"
        />
      </button>
      <div
        v-else
        class="m-album__grid"
        :class="{
          'm-album__grid--four':
            model.actualColumn === 2 && model.displayList.length === 4,
        }"
        :style="{
          gridTemplateColumns: `repeat(${model.actualColumn},minmax(0,1fr))`,
          gap: '6px',
        }"
      >
        <button
          v-for="(item, index) in model.displayList"
          :key="item.key"
          type="button"
          class="m-album__cell"
          :aria-label="`预览第 ${index + 1} 张，共 ${counts[group]} 张`"
          @click="open(group, index)"
        >
          <span
            v-if="(broken && index === 0) || failures.has(item.key)"
            class="m-album__fallback"
            ><i
              class="m-icon-glyph m-icon-image"
              aria-label="图片加载失败" /></span
          ><img
            v-else
            class="m-album__img"
            :src="item.thumb"
            :alt="`相册图片 ${index + 1}`"
            loading="lazy"
            @error="fail(item.key)"
          /><span
            v-if="
              model.remainCount > 0 && index === model.displayList.length - 1
            "
            class="m-album__more"
            >+{{ model.remainCount }}</span
          >
        </button>
      </div>
    </div>
  </section>
  <Teleport v-if="screen" :to="screen"
    ><div
      v-if="active >= 0"
      class="album-preview"
      role="dialog"
      aria-modal="true"
      aria-label="图片预览"
      tabindex="-1"
      ref="panel"
      @keydown.esc="close"
      @keydown.left="move(-1)"
      @keydown.right="move(1)"
    >
      <header>
        <span>{{ selected + 1 }} / {{ counts[active] }}</span
        ><button type="button" aria-label="关闭图片预览" @click="close">
          ×
        </button>
      </header>
      <img :src="photos[selected].url" :alt="`高清图 ${selected + 1}`" />
      <footer>
        <button type="button" @click="move(-1)">上一张</button
        ><button type="button" @click="move(1)">下一张</button>
      </footer>
    </div></Teleport
  >
</template>

<style scoped lang="scss">
.m-album {
  width: 100%;
  box-sizing: border-box;

  &__single {
    position: relative;
    display: inline-flex;
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    overflow: hidden;
    background-color: var(--m-fill-color-1, #f3f4f6);
  }

  &__single-img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__grid {
    display: grid;
    width: 100%;

    &--four {
      max-width: 72%;
    }
  }

  &__cell {
    position: relative;
    width: 100%;
    aspect-ratio: 1 / 1;
    overflow: hidden;
    background-color: var(--m-fill-color-1, #f3f4f6);
  }

  &__img {
    width: 100%;
    height: 100%;
    display: block;
  }

  &__fallback {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--m-fill-color-1, #f3f4f6);
  }

  &__more {
    position: absolute;
    inset: 0;
    background-color: rgb(0 0 0 / 48%);
    color: #ffffff;
    font-size: 19px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    display: flex;
    align-items: center;
    justify-content: center;
  }
}

.album-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 12px;
}
.album-controls input[type="number"] {
  width: 45px;
}
.m-album__cell,
.m-album__single {
  border-radius: 8px;
  padding: 0;
  vertical-align: top;
}
.m-album__img,
.m-album__single-img {
  object-fit: cover;
}
.m-album__fallback {
  min-height: 100%;
  font-size: 24px;
  color: var(--m-text-placeholder);
}
.album-preview {
  position: absolute;
  inset: 0;
  z-index: 70;
  background: #111;
  color: white;
  display: flex;
  flex-direction: column;
  outline: none;
}
.album-preview header,
.album-preview footer {
  padding: 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex: none;
  font-size: 13px;
}
.album-preview header button {
  font-size: 28px;
}
.album-preview > img {
  width: 100%;
  height: 0;
  min-height: 0;
  flex: 1;
  object-fit: contain;
}
.album-preview footer button {
  padding: 10px 20px;
}
</style>
