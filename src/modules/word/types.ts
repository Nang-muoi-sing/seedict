interface GlyphV1 {
  glyph: string;
  category: string;
  source: string;
}

export interface PhoneticsV1 {
  yngping: string;
  phonologyInitial?: string;
  phonologyFinal?: string;
  phonologyTone?: string;
}

export interface WordSeeDictV1 {
  text: string;
  glyphs: GlyphV1[];
  commentGlyph?: string;
  pronPrimary: string;
  prons: {
    pron: string;
    isSandhi: boolean;
    location: string;
    source: string;
  }[];
  commentPron?: string;
  phonetics: PhoneticsV1;
  expls: {
    lexical: string;
    expl: string;
    sent: string[];
  }[];
  commentExpl?: string;
  synonym?: string;
  antonym?: string;
}

export interface FengExplNodeV1 {
  expl: string;
  sent: string[];
  lexical?: string;
  node?: FengExplNodeV1[];
}

export interface WordFengV1 {
  text: string;
  pronLiteral: string;
  pronSandhi: string;
  expls: FengExplNodeV1[];
  comment: string;
  correction: string;
  refPage: number;
}

export interface WordCikLingV1 {
  text: string;
  tone: string;
  cikFinal: string;
  cikInitial: string;
  cikAnnotation: string;
  liAnnotateCik: string;
  liAnnotateCikOrder: number | null;
  lingFinal: string;
  lingInitial: string;
  lingAnnotation: string;
  liAnnotateLing: string;
  liAnnotateLingOrder: number | null;
  comment: string;
}

export interface WordResponseV1 {
  status: number;
  data: {
    w: string;
    result: {
      seedict: WordSeeDictV1;
      fengs: WordFengV1[];
      ciklings: WordCikLingV1[];
    };
  };
}

export interface Audio {
  yngping: string;
  md5: string;
  speaker: string;
}

export interface AudioResponse {
  status: number;
  data: {
    yngping: string;
    results: Audio[];
  };
}
