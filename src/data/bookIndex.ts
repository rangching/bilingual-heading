import type { LevelId, TrackTier } from '../types/curriculum';
import type { CURRICULUM_STATS as FullStats } from './books';
import raw from './bookIndex.json';

/**
 * 首頁用的輕量書目索引，避免首次開啟就下載 30 冊完整教材。
 * bookIndex.json 由 `npm run build:index` 從教材產生；`npm run verify:data` 會檢查兩者是否一致。
 */
export interface BookSummary {
  id: number;
  level: LevelId;
  track: TrackTier;
  titleEn: string;
  titleZh: string;
  eclTarget: string;
  primaryTense: string;
  lessonIds: string[];
  vocabIds: string[];
  patternCount: number;
  quizCount: number;
  /** 已上線的影片編號；空字串代表還沒有影片。 */
  videoId: string;
}

export const BOOK_SUMMARIES = raw.books as BookSummary[];
export const CURRICULUM_STATS: typeof FullStats = raw.stats;
/** 全站課數（30 冊各 4 課）。 */
export const TOTAL_LESSONS = raw.stats.totalLessons;
/** 有影片可看的冊別；導覽、首頁與網址都以此判斷要不要顯示影片入口。 */
export const VIDEO_BOOKS = BOOK_SUMMARIES.filter((b) => b.videoId);
