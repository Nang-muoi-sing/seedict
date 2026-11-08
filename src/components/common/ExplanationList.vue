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
import type { FengExplNode } from '@/modules/word/types';

interface Props {
  data: FengExplNode[];
  currentGlyph?: 'original' | 'canonical';
}

const props = withDefaults(defineProps<Props>(), {
  currentGlyph: 'canonical',
});
</script>
