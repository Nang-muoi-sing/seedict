<template>
  <div class="mb-5 mt-2 rounded-lg bg-white px-8 py-6 text-rosybrown-800">
    <div class="items-baseline">
      <span class="mr-2 text-3xl font-bold text-rosybrown-800 sm:text-4xl">
        <MarkedText :text="data.hanzi" />
      </span>

      <span class="text-xl text-rosybrown-500">
        /{{ data.pronLiteral }}/
        <template v-if="data.pronSandhi"> → /{{ data.pronSandhi }}/ </template>
      </span>
    </div>

    <div class="flex w-full justify-end">
      <button
        class="mb-4 cursor-pointer rounded bg-wheat-50 px-3 py-1 text-sm transition hover:bg-wheat-100"
        @click="toggleMode"
      >
        显示{{ glyphMode === 'original' ? '推荐用字' : '原书用字' }}
      </button>
    </div>

    <ExplanationList
      :explanations="data.explanations"
      :glyph-mode="glyphMode"
    />

    <p v-if="data.comment">
      <SeeSymbol class="text-rosybrown-700">注釋</SeeSymbol>
      {{ data.comment }}
    </p>

    <p class="mt-2 flex justify-end text-sm text-rosybrown-200">
      {{ data.reference }}
    </p>

    <template v-if="data.correction">
      <hr class="my-2 border-t-2 border-rosybrown-100" />

      <p>
        <SeeSymbol class="text-rosybrown-700">校注</SeeSymbol>
        {{ data.correction }}
      </p>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

import MarkedText from '@/components/common/MarkedText.vue';
import SeeSymbol from '@/components/common/SeeSymbol.vue';

import type { WordFeng } from '../types';

import ExplanationList from './ExplanationList.vue';

defineProps<{
  data: WordFeng;
}>();

const glyphMode = ref<'original' | 'canonical'>('canonical');

const toggleMode = () => {
  glyphMode.value = glyphMode.value === 'original' ? 'canonical' : 'original';
};
</script>
