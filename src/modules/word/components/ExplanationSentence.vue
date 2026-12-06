<template>
  <li class="my-1 mt-2 text-xl text-wheat-400">
    <RenderSentence :sentence="sentence" :show-corrections="showCorrections" />
  </li>
</template>

<script setup lang="ts">
import type { RenderSentence as RenderSentenceModel } from '../types';

import RenderSentence from './render/RenderSentence.vue';

withDefaults(
  defineProps<{
    sentence: RenderSentenceModel;
    showCorrections?: boolean;
  }>(),
  {
    showCorrections: false,
  }
);
</script>
