import type { Book, QuizQuestion, VocabItem } from '../../types/curriculum';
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

export const ALL_VOCAB: VocabItem[] = ALL_BOOKS.flatMap((b) => b.vocabulary);
export const ALL_QUIZZES: QuizQuestion[] = ALL_BOOKS.flatMap((b) => b.quizzes);

export function getBookById(bookId: number): Book {
  return ALL_BOOKS.find((b) => b.id === bookId) ?? BOOK_01;
}

export const CURRICULUM_STATS = {
  totalBooks: ALL_BOOKS.length,
  totalLessons: ALL_BOOKS.reduce((acc, b) => acc + b.lessons.length, 0),
  totalPatterns: ALL_BOOKS.reduce(
    (acc, b) => acc + b.lessons.reduce((lAcc, l) => lAcc + l.patterns.length, 0),
    0
  ),
  totalVocab: ALL_VOCAB.length,
  totalNavyVocab: ALL_VOCAB.filter((v) => v.isNavySpecial).length,
  totalDialogueTurns: ALL_BOOKS.reduce((acc, b) => acc + b.dialogue.length, 0),
  totalQuizzes: ALL_QUIZZES.length,
};
