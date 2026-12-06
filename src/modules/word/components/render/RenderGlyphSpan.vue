<template>
  <span
    v-if="span.ruby"
    class="inline-grid grid-rows-[auto_auto] justify-items-center gap-y-[0.1em] align-baseline leading-none"
  >
    <span
      class="whitespace-nowrap px-[0.08em] text-[0.5em] leading-none text-rosybrown-700"
    >
      {{ span.ruby.cursive }}
    </span>

    <span class="inline-flex leading-none">
      <span
        v-for="(glyph, index) in span.glyphs"
        :key="index"
        class="relative inline-block leading-none"
        :class="{
          'after:absolute after:-bottom-[0.3em] after:left-1/2 after:h-[0.15em] after:w-[0.15em] after:-translate-x-1/2 after:rounded-full after:bg-current after:content-[\'\']':
            glyph.isSubstitute,
        }"
      >
        {{ glyph.text }}
      </span>
    </span>
  </span>

  <span v-else class="inline-flex leading-none">
    <span
      v-for="(glyph, index) in span.glyphs"
      :key="index"
      class="relative inline-block leading-none"
      :class="{
        'after:absolute after:-bottom-[0.15em] after:left-1/2 after:h-[0.15em] after:w-[0.15em] after:-translate-x-1/2 after:rounded-full after:bg-current after:content-[\'\']':
          glyph.isSubstitute,
      }"
    >
      {{ glyph.text }}
    </span>
  </span>
</template>

<script setup lang="ts">
import type { RenderGlyphSpan } from '@/modules/word/types';

defineProps<{
  span: RenderGlyphSpan;
}>();
</script>
