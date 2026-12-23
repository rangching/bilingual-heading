import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  CURRICULUM_STATS,
  getAdvancedUpgrade,
} from '../src/data/books/index.ts';
import { VIDEO_UNITS } from '../src/data/videos.ts';

/** 從完整教材算出首頁索引；build-book-index.ts 寫檔、verify-curriculum.ts 比對都用這一份。 */
export function computeBookIndex(): string {
  const videoId = (bookId: number) =>
    VIDEO_UNITS.find((v) => v.bookId === bookId && v.youtubeId)?.id ?? '';
  const books = [
    ...ALL_BOOKS.map((b) => ({
      id: b.id,
      level: b.level,
      track: 'basic',
      titleEn: b.titleEn,
      titleZh: b.titleZh,
      eclTarget: b.eclTarget,
      primaryTense: b.primaryTense,
      lessonIds: b.lessons.map((l) => l.id),
      vocabIds: b.vocabulary.map((v) => v.id),
      patternCount: b.lessons.reduce((n, l) => n + l.patterns.length, 0),
      quizCount: b.quizzes.length,
      videoId: videoId(b.id),
    })),
    ...ALL_ADVANCED_BOOKS.map((b) => ({
      id: b.id,
      level: b.level,
      track: b.track,
      titleEn: b.titleEn,
      titleZh: b.titleZh,
      eclTarget: b.eclTarget,
      primaryTense: b.primaryTense,
      lessonIds: (getAdvancedUpgrade(b.id)?.lessons ?? []).map((l) => l.id),
      vocabIds: b.vocabulary.map((v) => v.id),
      patternCount: b.patterns.length,
      quizCount: b.quizzes.length,
      videoId: videoId(b.id),
    })),
  ];
  return `${JSON.stringify({ stats: CURRICULUM_STATS, books }, null, 1)}\n`;
}
