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

export interface Ruby {
  cursive: string;
  typing: string;
}

export interface RenderGlyph {
  text: string;
  isSubstitute?: boolean;
}

export interface RenderGlyphSpan {
  glyphs: RenderGlyph[];
  ruby?: Ruby;
}

export interface RenderGlyphPart extends RenderGlyphSpan {
  kind: 'glyph';
}

export interface RenderPlainPart {
  kind: 'plain';
  text: string;
}

export type RenderInline = RenderGlyphPart | RenderPlainPart;

export interface RenderCorrectionPart {
  kind: 'correction';
  original: RenderInline[];
  corrected: RenderInline[];
}

export interface RenderAnnotationPart {
  kind: 'annotation';
  parts: RenderPart[];
  annotation: string;
}

export type RenderPart =
  | RenderInline
  | RenderCorrectionPart
  | RenderAnnotationPart;

export interface RenderSentence {
  parts: RenderPart[];
}

export interface WordGraph {
  graph: string;
  category: string;
  formation: string;
}

export interface WordPronunciation {
  yngping: string;
  ipa?: string;
  isSandhi: boolean;
  locality: string;
  source: string;
}

export interface YngpingToken {
  text: string;
  tone: string;
}

export interface YngpingTyping {
  plain: string;
  tokens: YngpingToken[];
}

export interface WordPhonetics {
  yngpingTyping?: YngpingTyping;
  yngpingCursive?: string;
  phonology?: string;
  romanized?: string;
  ipa?: string;
}

export interface WordExplanation {
  lexicalCategory?: string;
  content: string;
  sentences: RenderSentence[];
  children?: WordExplanation[];
}

export interface WordSeedict {
  hanzi: string;
  rubifiedHanzi: RenderGlyphSpan[];

  graphs: WordGraph[];
  graphComment?: string;

  yngping?: string;

  pronunciations: WordPronunciation[];
  pronunciationComment?: string;
  phonetics?: WordPhonetics;

  explanations: WordExplanation[];
  explanationComment?: string;
}

export interface WordFeng {
  hanzi: string;
  pronLiteral: string;
  pronSandhi?: string;

  explanations: WordExplanation[];

  comment?: string;
  correction?: string;
  reference: string;
}

export interface CikOrLingEntry {
  citation?: string;
  gloss?: string;

  initial: string;
  final: string;
  tone: string;
}

export interface WordCikLingEntry {
  text: string;
  cik: CikOrLingEntry;
  ling: CikOrLingEntry;
  comment?: string;
}

export interface CikLingLeaderette {
  content: string;
  citations: string[];
}

export interface WordCikLing {
  entries: WordCikLingEntry[];
  leaderettes: CikLingLeaderette[];
  reference: string;
}

export interface WordResult {
  wid: string;
  seedict: WordSeedict;
  fengs: WordFeng[];
  cikling: WordCikLing;
}

export interface WordResponse {
  status: number;
  data: WordResult;
}
