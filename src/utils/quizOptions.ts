import { VIDEO_QUIZZES } from '../data/videos';
import type { QuizQuestion } from '../types/curriculum';

export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/**
 * 打亂選項順序，正解編號一起換。作答期間要保存同一份結果，不要每次算圖重新呼叫。
 * 解說文字因此不能寫「選項 A」「第二個選項」，要引用選項原文；`npm run verify:data` 會檢查。
 */
export function shuffleOptions<Q extends Pick<QuizQuestion, 'options' | 'correctIndex'>>(q: Q): Q {
  const order = shuffle(q.options.map((_, i) => i));
  return {
    ...q,
    options: order.map((i) => q.options[i]) as QuizQuestion['options'],
    correctIndex: order.indexOf(q.correctIndex) as QuizQuestion['correctIndex'],
  };
}

const VIDEO_QUIZ_IDS = new Set(VIDEO_QUIZZES.map((q) => q.id));

export function isVideoQuiz(q: QuizQuestion): boolean {
  return VIDEO_QUIZ_IDS.has(q.id);
}
