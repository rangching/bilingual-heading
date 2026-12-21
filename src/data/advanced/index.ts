import type { AdvancedBook, QuizQuestion, TrackTier, VocabItem } from '../../types/curriculum';
import { LEVEL_III_BOOKS } from './level3';
import { LEVEL_IV_BOOKS } from './level4';

export { LEVEL_III_BOOKS, LEVEL_IV_BOOKS };

export const ALL_ADVANCED_BOOKS: AdvancedBook[] = [
  ...LEVEL_III_BOOKS,
  ...LEVEL_IV_BOOKS,
];

export const ALL_ADVANCED_VOCAB: VocabItem[] = ALL_ADVANCED_BOOKS.flatMap(
  (b) => b.vocabulary
);

export const ALL_ADVANCED_QUIZZES: QuizQuestion[] = ALL_ADVANCED_BOOKS.flatMap(
  (b) => b.quizzes
);

export const LEVEL_III_QUIZZES: QuizQuestion[] = LEVEL_III_BOOKS.flatMap(
  (b) => b.quizzes
);

export const LEVEL_IV_QUIZZES: QuizQuestion[] = LEVEL_IV_BOOKS.flatMap(
  (b) => b.quizzes
);

export function getAdvancedBookById(bookId: number): AdvancedBook | undefined {
  return ALL_ADVANCED_BOOKS.find((b) => b.id === bookId);
}

export const TRACK_META: Record<
  TrackTier,
  {
    id: TrackTier;
    labelZh: string;
    labelEn: string;
    bookRange: string;
    eclRange: string;
    descriptionZh: string;
    badgeClass: string;
    order: number;
  }
> = {
  basic: {
    id: 'basic',
    labelZh: '初級班',
    labelEn: 'Basic Track',
    bookRange: 'Books 1–12（Level I–II）',
    eclRange: 'ECL 20–40',
    descriptionZh: '紮實建立基礎句型、核心時態、營舍與艦港高頻軍語及日常對話能力。',
    badgeClass: 'badge-teal',
    order: 0,
  },
  reserve: {
    id: 'reserve',
    labelZh: '儲備班',
    labelEn: 'Reserve Track',
    bookRange: 'Books 13–18（Level III）',
    eclRange: 'ECL 35–60',
    descriptionZh: '進階被動語態、第二類假設語氣、過去情態動詞、附加問句與使役動詞。',
    badgeClass: 'badge-gold',
    order: 1,
  },
  advanced: {
    id: 'advanced',
    labelZh: '精進班',
    labelEn: 'Advanced Track',
    bookRange: 'Books 19–24（Level IV）',
    eclRange: 'ECL 65–79（含以上）',
    descriptionZh: '第三類假設、假設法、倒裝條件句、否定倒裝、高階慣用語與軍事閱讀推論。',
    badgeClass: 'bg-[#0a1e3d] text-gold-300 border border-gold-400/60',
    order: 2,
  },
};
