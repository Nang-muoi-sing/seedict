<template>
  <div class="mb-5 mt-2 overflow-hidden rounded-lg bg-white text-rosybrown-800">
    <table v-if="graphs.length" class="w-full border-collapse">
      <thead class="bg-rosybrown-300 text-center">
        <tr>
          <th class="py-1 text-white">用字</th>
          <th class="py-1 text-white">类别</th>
          <th class="py-1 text-white">构形</th>
        </tr>
      </thead>

      <tbody class="text-center">
        <tr
          v-for="graph in graphs"
          :key="`${graph.graph}:${graph.category}:${graph.formation}`"
        >
          <td class="py-1.5 text-xl">
            {{ graph.graph }}
          </td>

          <td class="py-2">
            <Badge v-if="graph.category">
              {{ graph.category }}
            </Badge>

            <span v-else class="text-rosybrown-300"> — </span>
          </td>

          <td class="py-1.5">
            {{ graph.formation }}
          </td>
        </tr>
      </tbody>
    </table>

    <hr
      v-if="graphs.length && comment"
      class="border-t-2 border-rosybrown-100"
    />

    <div
      v-if="comment"
      class="px-8"
      :class="{
        'pb-4 pt-2': graphs.length,
        'py-6': !graphs.length,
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
import Badge from '@/components/common/Badge.vue';
import SeeSymbol from '@/components/common/SeeSymbol.vue';

import type { WordGraph } from '../types';

defineProps<{
  graphs: WordGraph[];
  comment?: string;
}>();
</script>
