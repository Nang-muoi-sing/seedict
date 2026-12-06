import {
  computed,
  onScopeDispose,
  ref,
  shallowRef,
  toValue,
  watch,
  type MaybeRefOrGetter,
} from 'vue';

import { apiV1Url } from '@/utils/api';
import type { Audio, AudioResponse, WordResponseV1 } from './types';

type WordEntry = WordResponseV1['data']['result'];

const speakerPriority: Readonly<Record<string, number>> = {
  hy: 1,
  lk: 2,
};

const getSpeakerPriority = (speaker: string) => speakerPriority[speaker] ?? 3;

const pickPrimaryAudio = (results: readonly Audio[]): Audio | null =>
  [...results].sort((a, b) => {
    const priorityDiff =
      getSpeakerPriority(a.speaker) - getSpeakerPriority(b.speaker);

    return priorityDiff !== 0
      ? priorityDiff
      : a.speaker.localeCompare(b.speaker);
  })[0] ?? null;

const isAbortError = (error: unknown) =>
  error instanceof DOMException && error.name === 'AbortError';

const fetchWordEntry = async (
  word: string,
  signal: AbortSignal
): Promise<WordEntry> => {
  const response = await fetch(apiV1Url('/word/', { w: word }), {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to load word: ${response.status}`);
  }

  const data = (await response.json()) as WordResponseV1;

  return data.data.result;
};

const fetchAudio = async (
  yngping: string,
  signal: AbortSignal
): Promise<Audio[]> => {
  const response = await fetch(apiV1Url('/audio/', { yngping }), {
    signal,
  });

  if (!response.ok) {
    throw new Error(`Failed to load audio: ${response.status}`);
  }

  const data = (await response.json()) as AudioResponse;

  return data.data.results;
};

export function useWordEntryV1(word: MaybeRefOrGetter<string | undefined>) {
  const entry = shallowRef<WordEntry | null>(null);
  const primaryAudio = shallowRef<Audio | null>(null);

  const loading = ref(false);
  const error = shallowRef<unknown>(null);

  const ossUrl = import.meta.env.VITE_OSS_URL || '/';

  let controller: AbortController | null = null;

  const loadPrimaryAudio = async (yngping: string, signal: AbortSignal) => {
    try {
      const results = await fetchAudio(yngping, signal);

      if (!signal.aborted) {
        primaryAudio.value = pickPrimaryAudio(results);
      }
    } catch (cause) {
      if (!isAbortError(cause)) {
        console.error(cause);
      }
    }
  };

  const load = async (query: string) => {
    controller?.abort();

    const currentController = new AbortController();
    controller = currentController;

    loading.value = true;
    error.value = null;
    primaryAudio.value = null;

    try {
      const nextEntry = await fetchWordEntry(query, currentController.signal);

      if (currentController.signal.aborted) {
        return;
      }

      entry.value = nextEntry;

      const yngping = nextEntry.seedict.pronPrimary;

      if (yngping) {
        void loadPrimaryAudio(yngping, currentController.signal);
      }
    } catch (cause) {
      if (!isAbortError(cause)) {
        error.value = cause;
        console.error(cause);
      }
    } finally {
      if (controller === currentController) {
        loading.value = false;
      }
    }
  };

  watch(
    () => toValue(word),
    (query) => {
      if (!query) {
        controller?.abort();
        controller = null;

        entry.value = null;
        primaryAudio.value = null;
        loading.value = false;
        error.value = null;

        return;
      }

      void load(query);
    },
    { immediate: true }
  );

  onScopeDispose(() => {
    controller?.abort();
  });

  const voiceUrl = computed(() => {
    const audio = primaryAudio.value;

    return audio ? `${ossUrl}/audio/${audio.speaker}/${audio.md5}.mp3` : '';
  });

  const reload = () => {
    const query = toValue(word);

    return query ? load(query) : Promise.resolve();
  };

  return {
    entry: computed(() => entry.value),
    loading: computed(() => loading.value),
    error: computed(() => error.value),
    voiceUrl,
    reload,
  };
}
