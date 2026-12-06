<template>
  <div
    class="mb-5 mt-2 flex flex-wrap gap-3 rounded-lg bg-white px-8 py-6 text-rosybrown-800"
  >
    <p v-if="data.phonology"><Badge>音韵地位</Badge>{{ data.phonology }}</p>
    <p v-if="data.romanized"><Badge>教会罗马字</Badge>{{ data.romanized }}</p>
    <p v-if="data.ipa"><Badge>国际音标</Badge>/{{ data.ipa }}/</p>
    <p v-if="data.yngpingTyping">
      <Badge>榕拼键入</Badge
      ><span>
        <template
          v-for="(token, index) in data.yngpingTyping.tokens"
          :key="index"
        >
          {{ index > 0 ? ' ' : ''
          }}<span class="whitespace-nowrap"
            >{{ token.text }}<sup>{{ token.tone }}</sup></span
          >
        </template>
      </span>
    </p>
    <p v-if="data.yngpingCursive">
      <Badge>榕拼手写</Badge><span>{{ data.yngpingCursive }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
import Badge from '@/components/common/Badge.vue';
import type { WordPhonetics } from '@/modules/word/types';

const props = defineProps<{
  data: WordPhonetics;
}>();
</script>
