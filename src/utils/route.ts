import { VIDEO_BOOKS } from '../data/bookIndex';
import { NEWS_TOPICS } from '../data/newsTopics';
import { SITE_NAME, SITE_TAGLINE } from '../data/site';
import { HAS_ALCPT } from '../lib/alcpt';
import type { AppView } from '../types/curriculum';

export type LessonNumber = 1 | 2 | 3 | 4;
export type Route =
  | { view: 'curriculum'; bookId: number; lessonNumber: LessonNumber }
  | { view: 'videos'; bookId: number | null }
  | { view: 'news'; newsId: string | null }
  | { view: Exclude<AppView, 'curriculum' | 'videos' | 'news'> };

const TOTAL_BOOKS = 30;
const SIMPLE_VIEWS = ['tenses', 'vocab', 'exam', 'alcpt', 'navy', 'instructor'] as const;

const VIEW_TITLES: Record<AppView, string> = {
  dashboard: '',
  curriculum: '課程教材',
  videos: '影片學習',
  news: '時事週報',
  tenses: '時態矩陣',
  vocab: '軍用單字卡',
  exam: '模擬測驗',
  alcpt: 'ALCPT 歷屆',
  navy: '海軍口令與禮儀',
  instructor: '教官後台',
};
const NEWS_ID = /^(\d{4}-W\d{2})-([a-z]+)$/;
const SITE_TITLE = `${SITE_NAME}｜${SITE_TAGLINE}`;

/**
 * `#/vocab`、`#/book/13/2`（第 13 冊第 2 課）、`#/videos/1`（第 1 冊影片）；
 * 無法辨識的網址一律回首頁。還沒上線的冊別（如 `#/videos/25`）保留冊號，
 * 由影片列表說明尚未上線；之後影片上線，同一個連結就能直接看。
 * 時事週報 `#/news/2027-W01-law` 也一樣，已下架或還沒上線的由列表說明。
 */
export function parseHash(hash: string): Route {
  const [name, book, lesson] = hash.replace(/^#\/?/, '').split('/');
  if (name === 'book') {
    const bookId = Number(book);
    const lessonNumber = lesson ? Number(lesson) : 1;
    if (
      Number.isInteger(bookId) && bookId >= 1 && bookId <= TOTAL_BOOKS &&
      Number.isInteger(lessonNumber) && lessonNumber >= 1 && lessonNumber <= 4
    ) {
      return { view: 'curriculum', bookId, lessonNumber: lessonNumber as LessonNumber };
    }
    return { view: 'dashboard' };
  }
  if (name === 'videos') {
    if (!VIDEO_BOOKS.length) return { view: 'dashboard' };
    const bookId = Number(book);
    const known = Number.isInteger(bookId) && bookId >= 1 && bookId <= TOTAL_BOOKS;
    return { view: 'videos', bookId: known ? bookId : null };
  }
  if (name === 'news') return { view: 'news', newsId: NEWS_ID.test(book ?? '') ? book : null };
  const view = SIMPLE_VIEWS.find((v) => v === name);
  if (!view || (view === 'alcpt' && !HAS_ALCPT)) return { view: 'dashboard' };
  return { view };
}

export function toHash(route: Route): string {
  if (route.view === 'curriculum') return `#/book/${route.bookId}/${route.lessonNumber}`;
  if (route.view === 'videos') return route.bookId === null ? '#/videos' : `#/videos/${route.bookId}`;
  if (route.view === 'news') return route.newsId === null ? '#/news' : `#/news/${route.newsId}`;
  return route.view === 'dashboard' ? '#/' : `#/${route.view}`;
}

export function pageTitle(route: Route): string {
  if (route.view === 'dashboard') return SITE_TITLE;
  let detail = '';
  if (route.view === 'curriculum') detail = ` Book ${route.bookId} 第 ${route.lessonNumber} 課`;
  if (route.view === 'videos' && route.bookId !== null) detail = ` Book ${route.bookId}`;
  if (route.view === 'news' && route.newsId !== null) {
    const [, week, topic] = NEWS_ID.exec(route.newsId) ?? [];
    const label = NEWS_TOPICS.find((t) => t.id === topic)?.labelZh;
    detail = ` ${[week, label].filter(Boolean).join(' ')}`;
  }
  return `${VIEW_TITLES[route.view]}${detail}｜${SITE_NAME}`;
}

export function scrollToTop(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
}
