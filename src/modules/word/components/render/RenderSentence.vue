<template>
  <span>
    <RenderPart
      v-for="(part, index) in sentence.parts"
      :key="index"
      :part="part"
      :show-corrections="showCorrections"
    />
  </span>
</template>

<script setup lang="ts">
import type { RenderSentence } from '@/modules/word/types';

import RenderPart from './RenderPart.vue';

withDefaults(
  defineProps<{
    sentence: RenderSentence;
    showCorrections?: boolean;
  }>(),
  {
    showCorrections: false,
  }
);
</script>
