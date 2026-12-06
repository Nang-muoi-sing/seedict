<template>
  <template v-if="!showCorrections">
    <RenderPart
      v-for="(part, index) in correction.corrected"
      :key="index"
      :part="part"
      :show-corrections="showCorrections"
    />
  </template>

  <template v-else>
    <del
      v-if="correction.original.length"
      class="bg-red-50 px-[0.08em] text-red-800 [&_*]:line-through [&_*]:decoration-red-800 [&_*]:decoration-2"
    >
      <RenderPart
        v-for="(part, index) in correction.original"
        :key="index"
        :part="part"
        :show-corrections="showCorrections"
      />
    </del>

    <ins
      v-if="correction.corrected.length"
      class="bg-green-50 px-[0.08em] text-green-800 no-underline"
    >
      <RenderPart
        v-for="(part, index) in correction.corrected"
        :key="index"
        :part="part"
        :show-corrections="showCorrections"
      />
    </ins>
  </template>
</template>

<script setup lang="ts">
import type { RenderCorrectionPart } from '../../types';

import RenderPart from './RenderPart.vue';

defineProps<{
  correction: RenderCorrectionPart;
  showCorrections: boolean;
}>();
</script>
