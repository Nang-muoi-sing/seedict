<template>
  <div>
    <ExplNodeList
      :nodes="props.data"
      :path="[]"
      :currentGlyph="props.currentGlyph"
    />
  </div>
</template>

<script setup lang="ts">
import ExplNodeList from './ExplNodeList.vue';
import type { FengExplNodeV1 } from '@/modules/word/types';

interface Props {
  data: FengExplNodeV1[];
  currentGlyph?: 'original' | 'canonical';
}

const props = withDefaults(defineProps<Props>(), {
  currentGlyph: 'canonical',
});
</script>
