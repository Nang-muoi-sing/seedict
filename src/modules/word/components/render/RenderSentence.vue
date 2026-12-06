<template>
  <span>
    <RenderPart
      v-for="(part, index) in sentence.parts"
      :key="index"
      :part="part"
      :glyph-mode="glyphMode"
    />
  </span>
</template>

<script setup lang="ts">
import type { RenderSentence } from '@/modules/word/types';

import RenderPart from './RenderPart.vue';

withDefaults(
  defineProps<{
    sentence: RenderSentence;
    glyphMode?: 'original' | 'canonical';
  }>(),
  {
    glyphMode: 'canonical',
  }
);
</script>
