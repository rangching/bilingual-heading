import type { Book, QuizQuestion, TrackTier, VocabItem } from '../../types/curriculum';
import {
  ALL_ADVANCED_BOOKS,
  ALL_ADVANCED_QUIZZES,
  ALL_ADVANCED_VOCAB,
  LEVEL_III_BOOKS,
  LEVEL_III_QUIZZES,
  LEVEL_IV_BOOKS,
  LEVEL_IV_QUIZZES,
  LEVEL_V_BOOKS,
  LEVEL_V_QUIZZES,
  TRACK_META,
  getAdvancedBookById,
} from '../advanced';
import {
  ALL_ADVANCED_UPGRADES,
  ALL_DRILL_ITEMS,
  ALL_ENRICHMENTS,
  ALL_IDIOMS,
  ALL_LISTENING_ITEMS,
  ALL_READINGS,
  EXTRA_ADVANCED_VOCAB,
  getAdvancedUpgrade,
  getBookEnrichment,
} from '../enrichment';
import { BOOK_01 } from './book01';
import { BOOK_02 } from './book02';
import { BOOK_03 } from './book03';
import { BOOK_04 } from './book04';
import { BOOK_05 } from './book05';
import { BOOK_06 } from './book06';
import { BOOK_07 } from './book07';
import { BOOK_08 } from './book08';
import { BOOK_09 } from './book09';
import { BOOK_10 } from './book10';
import { BOOK_11 } from './book11';
import { BOOK_12 } from './book12';

export {
  ALL_ADVANCED_BOOKS,
  ALL_DRILL_ITEMS,
  ALL_ENRICHMENTS,
  ALL_IDIOMS,
  ALL_LISTENING_ITEMS,
  ALL_READINGS,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  LEVEL_V_BOOKS,
  TRACK_META,
  getAdvancedBookById,
  getAdvancedUpgrade,
  getBookEnrichment,
};

export const ALL_BOOKS: Book[] = [
  BOOK_01,
  BOOK_02,
  BOOK_03,
  BOOK_04,
  BOOK_05,
  BOOK_06,
  BOOK_07,
  BOOK_08,
  BOOK_09,
  BOOK_10,
  BOOK_11,
  BOOK_12,
];

export const LEVEL_I_BOOKS: Book[] = ALL_BOOKS.filter((b) => b.level === 1);
export const LEVEL_II_BOOKS: Book[] = ALL_BOOKS.filter((b) => b.level === 2);

export const BASIC_VOCAB: VocabItem[] = ALL_BOOKS.flatMap((b) => b.vocabulary);
export const BASIC_QUIZZES: QuizQuestion[] = ALL_BOOKS.flatMap((b) => b.quizzes);

// Extended full bank across Books 1–30 (Level I–V, 672 vocab, 390 MCQ quizzes)
export const ALL_VOCAB: VocabItem[] = [
  ...BASIC_VOCAB,
  ...ALL_ADVANCED_VOCAB,
  ...EXTRA_ADVANCED_VOCAB,
];
export const ALL_QUIZZES: QuizQuestion[] = [...BASIC_QUIZZES, ...ALL_ADVANCED_QUIZZES];

export const TRACK_QUIZZES: Record<TrackTier, QuizQuestion[]> = {
  basic: BASIC_QUIZZES,
  reserve: LEVEL_III_QUIZZES,
  advanced: [...LEVEL_IV_QUIZZES, ...LEVEL_V_QUIZZES],
};

export function getBookById(bookId: number): Book {
  return ALL_BOOKS.find((b) => b.id === bookId) ?? BOOK_01;
}

export function getQuestionTrack(bookId: number): TrackTier {
  if (bookId >= 19) return 'advanced';
  if (bookId >= 13) return 'reserve';
  return 'basic';
}

function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Builds a balanced 24-question cross-level ALCPT placement test:
 * 8 Basic (B1–12) + 8 Reserve (B13–18) + 8 Advanced (B19–30)
 */
export function buildPlacementExam(): QuizQuestion[] {
  const b8 = shuffleItems(BASIC_QUIZZES).slice(0, 8);
  const r8 = shuffleItems(LEVEL_III_QUIZZES).slice(0, 8);
  const a8 = shuffleItems(TRACK_QUIZZES.advanced).slice(0, 8);
  return [...b8, ...r8, ...a8];
}

export const CURRICULUM_STATS = {
  totalBooks: ALL_BOOKS.length + ALL_ADVANCED_BOOKS.length,
  basicBooks: ALL_BOOKS.length,
  advancedBooks: ALL_ADVANCED_BOOKS.length,
  totalLessons:
    ALL_BOOKS.reduce((acc, b) => acc + b.lessons.length, 0) +
    ALL_ADVANCED_UPGRADES.reduce((acc, u) => acc + u.lessons.length, 0),
  totalPatterns:
    ALL_BOOKS.reduce(
      (acc, b) => acc + b.lessons.reduce((lAcc, l) => lAcc + l.patterns.length, 0),
      0
    ) +
    ALL_ADVANCED_BOOKS.reduce((acc, b) => acc + b.patterns.length, 0) +
    ALL_ADVANCED_UPGRADES.reduce(
      (acc, u) => acc + u.lessons.reduce((lAcc, l) => lAcc + l.patterns.length, 0),
      0
    ),
  totalVocab: ALL_VOCAB.length,
  totalNavyVocab: ALL_VOCAB.filter((v) => v.isNavySpecial).length,
  totalDialogueTurns:
    ALL_BOOKS.reduce((acc, b) => acc + b.dialogue.length, 0) +
    ALL_ADVANCED_UPGRADES.reduce((acc, u) => acc + u.dialogue.length, 0),
  totalDialogues: ALL_BOOKS.length + ALL_ADVANCED_UPGRADES.length,
  totalReadings: ALL_READINGS.length,
  totalReadingQuestions: ALL_READINGS.reduce((acc, r) => acc + r.questions.length, 0),
  totalListening: ALL_LISTENING_ITEMS.length,
  totalDrills: ALL_DRILL_ITEMS.length,
  totalIdioms: ALL_IDIOMS.length,
  totalQuizzes: ALL_QUIZZES.length,
};
