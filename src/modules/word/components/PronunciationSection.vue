<template>
  <div class="mb-5 mt-2 overflow-hidden rounded-lg bg-white text-rosybrown-800">
    <table v-if="pronunciations.length" class="w-full border-collapse">
      <thead class="bg-rosybrown-300 text-center">
        <tr>
          <th class="py-1 text-white">读音</th>
          <th class="py-1 text-white">连读</th>
          <th class="py-1 text-white">地区</th>
        </tr>
      </thead>

      <tbody class="text-center">
        <tr
          v-for="pronunciation in pronunciations"
          :key="
            [
              pronunciation.yngping,
              pronunciation.locality,
              pronunciation.source,
              pronunciation.isSandhi,
            ].join(':')
          "
        >
          <td class="py-1.5">
            <template v-if="pronunciation.ipa">
              /{{ pronunciation.ipa }}/
            </template>

            <template v-else>
              {{ pronunciation.yngping }}
            </template>
          </td>

          <td class="flex items-center justify-center py-2 md:hidden">
            <Badge v-if="pronunciation.isSandhi">连</Badge>
            <Badge v-else>本</Badge>
          </td>

          <td class="hidden items-center justify-center py-2 md:flex">
            <Badge v-if="pronunciation.isSandhi">连读音</Badge>
            <Badge v-else>本字音</Badge>
          </td>

          <td class="py-1.5">
            {{ pronunciation.locality || '市区' }}
          </td>
        </tr>
      </tbody>
    </table>

    <hr
      v-if="pronunciations.length && comment"
      class="border-t-2 border-rosybrown-100"
    />

    <div
      v-if="comment"
      class="px-8"
      :class="{
        'pb-4 pt-2': pronunciations.length,
        'py-6': !pronunciations.length,
      }"
    >
      <p>
        <SeeSymbol class="text-rosybrown-700"> 注釋 </SeeSymbol>

        {{ comment }}
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">

import SeeSymbol from '@/components/common/SeeSymbol.vue';

import type { WordPronunciation } from '../types';

defineProps<{
  pronunciations: WordPronunciation[];
  comment?: string;
}>();
</script>
