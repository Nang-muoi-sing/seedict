<template>
  <span class="inline-grid align-baseline">
    <span class="min-w-full text-center">
      <RenderPart
        v-for="(part, index) in parts"
        :key="index"
        :part="part"
        :show-corrections="showCorrections"
      />
    </span>

    <span class="text-right text-sm text-wheat-400">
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
    showCorrections?: boolean;
  }>(),
  {
    showCorrections: false,
  }
);
</script>
