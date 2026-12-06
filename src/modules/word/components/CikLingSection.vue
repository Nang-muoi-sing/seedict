<template>
  <div
    v-if="data.entries.length || data.leaderettes.length"
    class="mb-5 mt-2 rounded-lg bg-white px-8 py-6"
  >
    <div v-if="data.entries.length" class="mb-2 space-y-2">
      <CikLingEntry
        v-for="(entry, index) in data.entries"
        :key="index"
        :data="entry"
      />
    </div>

    <div v-if="data.leaderettes.length" class="space-y-1 text-rosybrown-800">
      <p v-for="(leaderette, index) in data.leaderettes" :key="index">
        <Badge
          v-for="citation in leaderette.citations"
          :key="citation"
          class="mr-1"
        >
          {{ citation }}
        </Badge>

        {{ leaderette.content }}
      </p>
    </div>

    <p class="mt-2 flex justify-end text-sm text-rosybrown-200">
      {{ data.reference }}
    </p>
  </div>
</template>

<script setup lang="ts">
import Badge from '@/components/common/Badge.vue';

import type { WordCikLing } from '../types';

import CikLingEntry from './CikLingEntry.vue';

defineProps<{
  data: WordCikLing;
}>();
</script>
