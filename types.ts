export interface SentenceStem {
  id: number;
  stem: string;
  translation: string;
  example: string;
  exampleTranslation: string;
}

export interface Category {
  title: string;
  stems: SentenceStem[];
}
