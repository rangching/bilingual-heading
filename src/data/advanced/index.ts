import type { AdvancedBook, QuizQuestion, VocabItem } from '../../types/curriculum';
import { LEVEL_III_BOOKS } from './level3';
import { LEVEL_IV_BOOKS } from './level4';
import { LEVEL_V_BOOKS } from './level5';

export { LEVEL_III_BOOKS, LEVEL_IV_BOOKS, LEVEL_V_BOOKS };

export const ALL_ADVANCED_BOOKS: AdvancedBook[] = [
  ...LEVEL_III_BOOKS,
  ...LEVEL_IV_BOOKS,
  ...LEVEL_V_BOOKS,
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

export const LEVEL_V_QUIZZES: QuizQuestion[] = LEVEL_V_BOOKS.flatMap(
  (b) => b.quizzes
);

export function getAdvancedBookById(bookId: number): AdvancedBook | undefined {
  return ALL_ADVANCED_BOOKS.find((b) => b.id === bookId);
}

export { TRACK_META } from '../trackMeta';
