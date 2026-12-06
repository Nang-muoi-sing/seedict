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

        <CikLingSection
          :data="entry.ciklings"
          :is-commented-cik-ling="isCommentedCikLing"
        />
      </template>

      <template
        v-if="entry.seedict.prons.length > 0 || entry.seedict.commentPron"
      >
        <Subtitle text="各地方音"></Subtitle>
        <div
          class="mb-5 mt-2 overflow-hidden rounded-lg bg-white text-rosybrown-800"
        >
          <table
            v-if="entry.seedict.prons.length > 0"
            class="w-full border-collapse"
          >
            <thead class="bg-rosybrown-300 text-center">
              <tr>
                <th class="py-1 text-white">读音</th>
                <th class="py-1 text-white">连读</th>
                <th class="py-1 text-white">地区</th>
                <!-- <th class="hidden py-1 text-white md:block">来源</th> -->
              </tr>
            </thead>
            <tbody class="text-center">
              <tr v-for="(pron, index) in entry.seedict.prons" :key="index">
                <td class="py-1.5">{{ Utterance.of(pron.pron).toIPA() }}</td>
                <td class="flex items-center justify-center py-2 md:hidden">
                  <Badge v-if="pron.isSandhi">连</Badge>
                  <Badge v-else>本</Badge>
                </td>
                <td class="hidden items-center justify-center py-2 md:flex">
                  <Badge v-if="pron.isSandhi">连读音</Badge>
                  <Badge v-else>本字音</Badge>
                </td>
                <td class="py-1.5">
                  {{ pron.location == '' ? '市区' : pron.location }}
                </td>
                <!-- <td class="hidden py-1.5 md:block">
                  {{ sourceQuoteMap[pron.source] }}
                </td> -->
              </tr>
            </tbody>
          </table>
          <hr
            v-if="entry.seedict.prons.length > 0 && entry.seedict.commentPron"
            class="border-t-2 border-rosybrown-100"
          />
          <div
            class="px-8"
            :class="{
              'pb-4 pt-2': entry.seedict.prons.length > 0,
              'py-6': entry.seedict.prons.length <= 0,
            }"
            v-if="entry.seedict.commentPron"
          >
            <p>
              <SeeSymbol class="text-rosybrown-700">注釋 </SeeSymbol
              >{{ correctText(entry.seedict.commentPron) }}
            </p>
          </div>
        </div>
      </template>

      <!-- yngping 字段可能为空字符串 -->
      <template
        v-if="entry.seedict.phonetics && entry.seedict.phonetics.yngping"
      >
        <Subtitle text="注音一览"></Subtitle>
        <PronunciationSection
          :data="entry.seedict.phonetics"
        ></PronunciationSection>
      </template>

      <template
        v-if="entry.seedict.glyphs.length > 0 || entry.seedict.commentGlyph"
      >
        <Subtitle text="用字一览"></Subtitle>
        <div
          class="mb-5 mt-2 overflow-hidden rounded-lg bg-white text-rosybrown-800"
        >
          <table
            v-if="entry.seedict.glyphs.length > 0"
            class="w-full border-collapse"
          >
            <thead class="bg-rosybrown-300 text-center">
              <tr>
                <th class="py-1 text-white">用字</th>
                <th class="py-1 text-white">类别</th>
                <!-- <th class="py-1 text-white">来源</th> -->
              </tr>
            </thead>
            <tbody class="text-center">
              <tr v-for="(glyph, index) in entry.seedict.glyphs" :key="index">
                <td class="py-1.5">{{ glyph.glyph }}</td>
                <td class="flex items-center justify-center py-2">
                  <Badge v-if="glyph.category">{{ glyph.category }}</Badge>
                  <Badge v-else>N/A</Badge>
                </td>
                <!-- <td class="py-1.5">{{ glyph.source }}</td> -->
              </tr>
            </tbody>
          </table>

          <hr
            v-if="entry.seedict.glyphs.length > 0 && entry.seedict.commentGlyph"
            class="border-t-2 border-rosybrown-100"
          />

          <div
            class="px-8"
            :class="{
              'pb-4 pt-2': entry.seedict.glyphs.length > 0,
              'py-6': entry.seedict.glyphs.length <= 0,
            }"
            v-if="entry.seedict.commentGlyph"
          >
            <p>
              <SeeSymbol class="text-rosybrown-700">注釋</SeeSymbol>
              {{ correctText(entry.seedict.commentGlyph) }}
            </p>
          </div>
        </div>
      </template></template
    >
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
import PronunciationSection from '@/modules/word/components/PronunciationSection.vue';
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

const isCommentedCikLing = computed(
  () =>
    entry.value?.ciklings.some((item) => item.comment?.trim() !== '') ?? false
);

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
