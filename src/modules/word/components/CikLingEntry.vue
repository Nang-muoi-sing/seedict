<template>
  <div class="grid grid-cols-12 grid-rows-4 text-rosybrown-800 md:grid-rows-2">
    <div
      class="col-span-2 row-span-4 content-center text-3xl font-bold sm:text-4xl md:col-span-1 md:row-span-2"
    >
      {{ data.text }}
    </div>

    <div class="col-span-10 row-span-2 text-lg md:col-span-11 md:row-span-1">
      <p>
        <SeeSymbol class="text-rosybrown-700">戚書</SeeSymbol
        >{{ data.cik.initial
        }}<span class="mr-1 text-sm text-wheat-400">聲</span>{{ data.cik.final
        }}<span class="mr-1 text-sm text-wheat-400">韻</span>{{ data.cik.tone
        }}<span class="mr-3 text-sm text-wheat-400">調</span>

        <span
          v-if="data.cik.gloss"
          class="inline-block w-full text-wheat-400 md:inline md:w-fit"
        >
          <SeeSymbol class="text-rosybrown-700">注釋</SeeSymbol
          >{{ data.cik.gloss }}
        </span>

        <Badge v-if="data.cik.citation" class="ml-1">
          {{ data.cik.citation }}
        </Badge>
      </p>
    </div>

    <div class="col-span-10 row-span-2 text-lg md:col-span-11 md:row-span-1">
      <p>
        <SeeSymbol class="text-rosybrown-700">林書</SeeSymbol
        >{{ data.ling.initial
        }}<span class="mr-1 text-sm text-wheat-400">聲</span>{{ data.ling.final
        }}<span class="mr-1 text-sm text-wheat-400">韻</span>{{ data.ling.tone
        }}<span class="mr-3 text-sm text-wheat-400">調</span>

        <span
          v-if="data.ling.gloss"
          class="inline-block w-full text-wheat-400 md:inline md:w-fit"
        >
          <SeeSymbol class="text-rosybrown-700">注釋</SeeSymbol
          >{{ data.ling.gloss }}
        </span>

        <Badge v-if="data.ling.citation" class="ml-1">
          {{ data.ling.citation }}
        </Badge>
      </p>
    </div>
  </div>
</template>

<script setup lang="ts">
import Badge from '@/components/common/Badge.vue';
import SeeSymbol from '@/components/common/SeeSymbol.vue';

import type { WordCikLingEntry } from '../types';

defineProps<{
  data: WordCikLingEntry;
}>();
</script>
