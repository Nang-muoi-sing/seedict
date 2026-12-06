<template>
  <span class="inline-grid align-baseline text-2xl">
    <span class="min-w-full text-center">
      <RenderPart
        v-for="(part, index) in parts"
        :key="index"
        :part="part"
        :glyph-mode="glyphMode"
      />
    </span>

    <span class="mr-6 mt-1 text-right text-base text-wheat-400">
      {{ annotation }}
    </span>
  </span>
</template>

<script setup lang="ts">
import type { RenderPart as RenderPartModel } from '../../types';

import RenderPart from './RenderPart.vue';

withDefaults(
  defineProps<{
    parts: RenderPartModel[];
    annotation: string;
    glyphMode?: 'original' | 'canonical';
  }>(),
  {
    glyphMode: 'canonical',
  }
);
</script>
