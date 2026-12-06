<template>
  <div>
    <p>
      <span class="mr-2 font-semibold">
        {{ number }}
      </span>

      <SeeSymbol v-if="explanation.lexicalCategory">
        {{ explanation.lexicalCategory }}
      </SeeSymbol>

      {{ explanation.content }}
    </p>

    <ul
      v-if="explanation.sentences.length"
      class="mt-1 list-none space-y-1 pl-2 md:pl-6"
    >
      <ExplanationSentence
        v-for="(sentence, index) in explanation.sentences"
        :key="index"
        :sentence="sentence"
        :show-corrections="showCorrections"
      />
    </ul>

    <ExplanationList
      v-if="explanation.children?.length"
      :explanations="explanation.children"
      :path="currentPath"
      :show-corrections="showCorrections"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

import SeeSymbol from '@/components/common/SeeSymbol.vue';

import type { WordExplanation } from '../types';

import ExplanationList from './ExplanationList.vue';
import ExplanationSentence from './ExplanationSentence.vue';

const props = withDefaults(
  defineProps<{
    explanation: WordExplanation;
    index: number;
    path?: number[];
    showCorrections?: boolean;
  }>(),
  {
    path: () => [],
    showCorrections: false,
  }
);

const currentPath = computed(() => [...props.path, props.index]);

const number = computed(() => `${currentPath.value.join('.')}.`);
</script>
