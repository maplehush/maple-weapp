<script setup lang="ts">
import { ref, useId } from 'vue';

const options = ['跟随系统外观', '始终浅色模式', '始终深色模式'];
const value = ref(options[0]);
const groupName = useId();
</script>

<template>
  <h3 class="mp-sec">互斥单选组</h3>
  <fieldset class="mp-cell-group" aria-label="外观模式">
    <label v-for="option in options" :key="option" class="mp-cell is-clickable">
      {{ option }}
      <input v-model="value" class="mp-option" type="radio" :name="groupName" :value="option" />
    </label>
  </fieldset>
</template>
