import type { QuizQuestion, VideoUnit } from '../types/curriculum';
import generatedLessons from './videoLessons.json';
import published from './videoPublish.json';

type VideoLesson = Omit<VideoUnit, 'youtubeId' | 'durationSec'>;

/** 由 scripts/build-video-unit.py 寫入，不要手動編輯 videoPublish.json 與 videoLessons.json。 */
const PUBLISHED = published as Record<
  string,
  { youtubeId: string; durationSec: number } | undefined
>;

/** Book 2 起的標題、摘要與小測驗來自各影片單元的 web/lesson.json。 */
const GENERATED = Object.values(generatedLessons) as unknown as VideoLesson[];

const LESSONS: VideoLesson[] = [
  {
    id: 'b01-video',
    bookId: 1,
    titleEn: 'First Morning Check-In at DLIELC',
    titleZh: '報到第一天：this／that、be 動詞與基礎口令',
    summaryZh:
      '跟著林少尉到 DLIELC 報到，先聽一次全英文對話，再拆解指示代名詞、be 動詞簡答、祈使句與軍用時間，最後跟讀並重聽對話。',
    quizzes: [
      {
        id: 'b01-vq1',
        bookId: 1,
        skill: 'context',
        stemEn: 'Think about the check-in scene. Where is the afternoon briefing?',
        options: [
          'In Room 204',
          'In the galley after lunch',
          'In the auditorium next to the barracks',
          'At the main gate',
        ],
        correctIndex: 2,
        explanationEn: 'Instructor Miller says the briefing is in the auditorium next to the barracks.',
        explanationZh: 'Miller 教官說簡報在營舍旁邊的大禮堂（the auditorium next to the barracks）。',
      },
      {
        id: 'b01-vq2',
        bookId: 1,
        skill: 'vocabulary',
        stemEn: 'The briefing is at 1330. How do you say this time on base?',
        options: ['thirteen thirty', 'three thirty', 'thirteen hundred', 'one thirty hundred'],
        correctIndex: 0,
        explanationEn: 'Say the hour, then the minutes: 1330 is “thirteen thirty.”',
        explanationZh:
          '軍用時間先唸小時、再唸分鐘，1330 唸 thirteen thirty；只有整點才用 hundred，例如 1300 唸 thirteen hundred。',
      },
      {
        id: 'b01-vq3',
        bookId: 1,
        skill: 'grammar',
        stemEn: 'A: What are these booklets on the desk?  B: _____ your vocabulary guides.',
        options: ['That is', 'Those are', 'This is', 'Those is'],
        correctIndex: 1,
        explanationEn: '“Booklets” is plural, so use “those” with “are.”',
        explanationZh: 'booklets 是複數，指示代名詞用 those，be 動詞也要用複數 are。',
      },
      {
        id: 'b01-vq4',
        bookId: 1,
        skill: 'grammar',
        stemEn: 'Instructor: “Is this your textbook, Ensign Lin?”  Ensign Lin: “_____”',
        options: ['Yes, it’s.', 'Yes, this is.', 'Yes, I am.', 'Yes, it is.'],
        correctIndex: 3,
        explanationEn: 'Use “it” in the short answer, and do not contract “it is” after “Yes.”',
        explanationZh: '簡答用代名詞 it 代替 this；肯定簡答不可縮寫，所以是 Yes, it is.，不是 Yes, it’s.。',
      },
      {
        id: 'b01-vq5',
        bookId: 1,
        skill: 'context',
        stemEn: 'Your commanding officer says, “Close the hatch.” What is the correct Navy reply?',
        options: ['Aye, aye, sir.', 'Yes, it is.', 'You’re welcome, sir.', 'It’s at 0800, sir.'],
        correctIndex: 0,
        explanationEn: '“Aye, aye, sir” means “I understand the order and will carry it out.”',
        explanationZh: 'Aye, aye, sir. 表示「聽到命令，並會執行」，是海軍接受命令時的標準應答。',
      },
    ],
  },
  ...GENERATED,
];

export const VIDEO_UNITS: VideoUnit[] = LESSONS.map((lesson) => ({
  ...lesson,
  youtubeId: '',
  durationSec: 0,
  ...PUBLISHED[lesson.bookId],
}));

/** 影片小測驗題，供錯題本與後台查題；不併入 390 題題庫，也不進前測與模擬考抽題。 */
export const VIDEO_QUIZZES: QuizQuestion[] = VIDEO_UNITS.flatMap((v) => v.quizzes);

export function bookTranscriptPath(bookId: number): string {
  return `video/b${String(bookId).padStart(2, '0')}.json`;
}

export function getPublishedVideo(bookId: number): VideoUnit | undefined {
  return VIDEO_UNITS.find((v) => v.bookId === bookId && v.youtubeId);
}
