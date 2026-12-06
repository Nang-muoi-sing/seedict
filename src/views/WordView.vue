<template>
  <SideBar
    v-show="!loading"
    class="left-[2%] top-[170px] hidden xl:block 2xl:left-24"
  ></SideBar>
  <DefaultLayout>
    <!-- {{ wordResponse }} -->
    <PageSkeleton v-if="loading"></PageSkeleton>
    <template v-else-if="entry">
      <WordHeader
        :text="entry.seedict.text"
        :yngping="entry.seedict.pronPrimary"
        :voiceUrl="voiceUrl"
      ></WordHeader>

      <template
        v-if="
          entryV2 &&
          (entryV2.seedict.explanations.length > 0 ||
            entryV2.seedict.explanationComment)
        "
      >
        <Subtitle text="本站释义" />

        <div class="mb-5 mt-2 rounded-lg bg-white px-8 py-6 text-rosybrown-800">
          <ExplanationList :explanations="entryV2.seedict.explanations" />

          <p v-if="entryV2.seedict.explanationComment">
            <SeeSymbol class="text-rosybrown-700"> 注釋 </SeeSymbol>

            {{ entryV2.seedict.explanationComment }}
          </p>
        </div>
      </template>

      <template
        v-if="(entryV2?.fengs.length ?? 0) > 0 || entry.ciklings.length > 0"
      >
        <Subtitle text="辞书释义" />

        <template v-if="entryV2?.fengs.length">
          <FengSection
            v-for="feng in entryV2.fengs"
            :key="feng.hanzi + feng.reference"
            :data="feng"
          />
        </template>

        <CikLingSection :data="entryV2.cikling" />
      </template>

      <template
        v-if="
          entryV2.seedict.pronunciations.length > 0 ||
          entryV2.seedict.pronunciationComment
        "
      >
        <Subtitle text="各地方音"></Subtitle>
        <PronunciationSection
          :pronunciations="entryV2.seedict.pronunciations"
          :comment="entryV2.seedict.pronunciationComment"
        />
      </template>

      <template v-if="entryV2.seedict.phonetics">
        <Subtitle text="注音一览"></Subtitle>
        <PhoneticsSection :data="entryV2.seedict.phonetics" />
      </template>

      <template
        v-if="entryV2.seedict.graphs.length > 0 || entryV2.seedict.graphComment"
      >
        <Subtitle text="用字一览"></Subtitle>
        <GraphSection
          :graphs="entryV2.seedict.graphs"
          :comment="entryV2.seedict.graphComment"
        /> </template
    ></template>
  </DefaultLayout>
</template>

<script lang="ts" setup>
import { computed, nextTick, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import Badge from '@/components/common/Badge.vue';
import SeeSymbol from '@/components/common/SeeSymbol.vue';
import Subtitle from '@/components/common/Subtitle.vue';
import DefaultLayout from '@/components/layouts/DefaultLayout.vue';
import SideBar from '@/components/SideBar.vue';

import CikLingSection from '@/modules/word/components/CikLingSection.vue';
import FengSection from '@/modules/word/components/FengSection.vue';
import PageSkeleton from '@/modules/word/components/PageSkeleton.vue';
import PhoneticsSection from '@/modules/word/components/PhoneticsSection.vue';
import PronunciationSection from '@/modules/word/components/PronunciationSection.vue';
import GraphSection from '@/modules/word/components/GraphSection.vue';
import WordHeader from '@/modules/word/components/WordHeader.vue';
import ExplanationList from '@/modules/word/components/ExplanationList.vue';
import { useWordEntryV1 } from '@/modules/word/useWordEntryV1';
import { useWordEntry } from '@/modules/word/useWordEntry';

import { Utterance } from '@/utils/phonetics';
import { correctText } from '@/utils/typography';

const route = useRoute();
const router = useRouter();

const queryWord = computed(() => {
  const value = route.query.w;
  return typeof value === 'string' ? value : undefined;
});

const { entry, loading: loadingV1, voiceUrl } = useWordEntryV1(queryWord);

const { entry: entryV2, loading: loadingV2 } = useWordEntry(queryWord);

const loading = computed(() => loadingV1.value || loadingV2.value);

watch(
  () => entry.value?.seedict.text,
  (text) => {
    document.title = text ? `${text} - 词汇` : '米时典 SeeDict - 词汇';
  },
  { immediate: true }
);

const avoidAnchorScroll = (): string => {
  if (!route.hash) {
    return '';
  }
  const savedHash = route.hash;

  router
    .replace({
      ...route,
      hash: '',
    })
    .catch(() => {});

  return savedHash;
};

const scrollAnchor = (hashAnchor: string) => {
  if (!hashAnchor) {
    return;
  }

  const decodedHash = decodeURIComponent(hashAnchor);
  nextTick(() => {
    const target = document.querySelector(decodedHash);

    if (!target) {
      return;
    }

    target.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });

    router
      .replace({
        ...route,
        hash: decodedHash,
      })
      .catch(() => {});
  });
};

const savedHash = avoidAnchorScroll();

watch(loading, (isLoading, wasLoading) => {
  if (wasLoading && !isLoading) {
    window.setTimeout(() => {
      scrollAnchor(savedHash);
    }, 100);
  }
});
</script>
