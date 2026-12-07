<template>
  <SideBar
    v-show="!loading"
    class="left-[2%] top-[170px] hidden xl:block 2xl:left-24"
  ></SideBar>
  <DefaultLayout>
    <PageSkeleton v-if="loading"></PageSkeleton>
    <template v-else-if="entry">
      <WordHeader
        :text="entry.seedict.hanzi"
        :rubified-hanzi="entry.seedict.rubifiedHanzi"
        :voice-url="voiceUrl"
      />

      <template
        v-if="
          entry.seedict.explanations.length > 0 ||
          entry.seedict.explanationComment
        "
      >
        <Subtitle text="本站释义" />

        <div class="mb-5 mt-2 rounded-lg bg-white px-8 py-6 text-rosybrown-800">
          <ExplanationList :explanations="entry.seedict.explanations" />

          <p v-if="entry.seedict.explanationComment">
            <SeeSymbol class="text-rosybrown-700"> 注釋 </SeeSymbol>

            {{ entry.seedict.explanationComment }}
          </p>
        </div>
      </template>

      <template
        v-if="
          entry.fengs.length > 0 ||
          entry.cikling.entries.length > 0 ||
          entry.cikling.leaderettes.length > 0
        "
      >
        <Subtitle text="辞书释义" />

        <template v-if="entry.fengs.length">
          <FengSection
            v-for="feng in entry.fengs"
            :key="feng.hanzi + feng.reference"
            :data="feng"
          />
        </template>

        <CikLingSection :data="entry.cikling" />
      </template>

      <template
        v-if="
          entry.seedict.pronunciations.length > 0 ||
          entry.seedict.pronunciationComment
        "
      >
        <Subtitle text="各地方音"></Subtitle>

        <PronunciationSection
          :pronunciations="entry.seedict.pronunciations"
          :comment="entry.seedict.pronunciationComment"
        />
      </template>

      <template v-if="entry.seedict.phonetics">
        <Subtitle text="注音一览"></Subtitle>

        <PhoneticsSection :data="entry.seedict.phonetics" />
      </template>

      <template
        v-if="entry.seedict.graphs.length > 0 || entry.seedict.graphComment"
      >
        <Subtitle text="用字一览"></Subtitle>

        <GraphSection
          :graphs="entry.seedict.graphs"
          :comment="entry.seedict.graphComment"
        />
      </template>
    </template>
  </DefaultLayout>
</template>

<script lang="ts" setup>
import { computed, nextTick, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';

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
import { useWordEntry } from '@/modules/word/useWordEntry';

const route = useRoute();
const router = useRouter();

const wid = computed(() => {
  const value = route.params.wid;
  return typeof value === 'string' ? value : undefined;
});

const { entry, loading, voiceUrl } = useWordEntry(wid);

watch(
  () => entry.value?.seedict.hanzi,
  (hanzi) => {
    document.title = hanzi ? `${hanzi} - 词汇` : '米时典 SeeDict - 词汇';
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
