<template>
  <ol class="list-none" :class="path.length === 0 ? 'pl-0' : 'pl-2 md:pl-6'">
    <li v-for="(explanation, index) in explanations" :key="index" class="mb-2">
      <ExplanationNode
        :explanation="explanation"
        :index="index + 1"
        :path="path"
        :show-corrections="showCorrections"
      />
    </li>
  </ol>
</template>

<script setup lang="ts">
import type { WordExplanation } from '../types';

import ExplanationNode from './ExplanationNode.vue';

withDefaults(
  defineProps<{
    explanations: WordExplanation[];
    path?: number[];
    showCorrections?: boolean;
  }>(),
  {
    path: () => [],
    showCorrections: false,
  }
);
</script>
