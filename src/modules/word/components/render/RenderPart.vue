<template>
  <template v-if="part.kind === 'plain'">
    {{ part.text }}
  </template>

  <RenderGlyphSpan v-else-if="part.kind === 'glyph'" :span="part" />

  <template v-else-if="part.kind === 'correction'">
    <RenderPart
      v-for="(inline, index) in correctionParts"
      :key="index"
      :part="inline"
      :glyph-mode="glyphMode"
    />
  </template>

  <RenderAnnotation
    v-else-if="part.kind === 'annotation'"
    :parts="part.parts"
    :annotation="part.annotation"
    :glyph-mode="glyphMode"
  />
</template>

<script setup lang="ts">
import RenderAnnotation from './RenderAnnotation.vue';
import { computed } from 'vue';

import type {
  RenderInline,
  RenderPart as RenderPartModel,
} from '@/modules/word/types';

import RenderGlyphSpan from './RenderGlyphSpan.vue';

defineOptions({
  name: 'RenderPart',
});

const props = withDefaults(
  defineProps<{
    part: RenderPartModel;
    glyphMode?: 'original' | 'canonical';
  }>(),
  {
    glyphMode: 'canonical',
  }
);

const correctionParts = computed<RenderInline[]>(() => {
  if (props.part.kind !== 'correction') {
    return [];
  }

  return props.glyphMode === 'original'
    ? props.part.original
    : props.part.corrected;
});
</script>
