<template>
  <template v-if="part.kind === 'plain'">
    {{ part.text }}
  </template>

  <RenderGlyphSpan v-else-if="part.kind === 'glyph'" :span="part" />

  <RenderCorrection
    v-else-if="part.kind === 'correction'"
    :correction="part"
    :show-corrections="showCorrections"
  />

  <RenderAnnotation
    v-else-if="part.kind === 'annotation'"
    :parts="part.parts"
    :annotation="part.annotation"
    :show-corrections="showCorrections"
  />
</template>

<script setup lang="ts">
import RenderAnnotation from './RenderAnnotation.vue';
import RenderCorrection from './RenderCorrection.vue';
import RenderGlyphSpan from './RenderGlyphSpan.vue';
import { computed } from 'vue';

import type {
  RenderInline,
  RenderPart as RenderPartModel,
} from '@/modules/word/types';

defineOptions({
  name: 'RenderPart',
});

const props = withDefaults(
  defineProps<{
    part: RenderPartModel;
    showCorrections?: boolean;
  }>(),
  {
    showCorrections: false,
  }
);
</script>
