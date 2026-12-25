import { existsSync, readFileSync } from 'node:fs';
import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  ALL_DRILL_ITEMS,
  ALL_ENRICHMENTS,
  ALL_IDIOMS,
  ALL_LISTENING_ITEMS,
  ALL_QUIZZES,
  ALL_READINGS,
  ALL_VOCAB,
  CURRICULUM_STATS,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  LEVEL_V_BOOKS,
  TRACK_QUIZZES,
  buildPlacementExam,
  getAdvancedUpgrade,
  getBookEnrichment,
} from '../src/data/books/index.ts';
import { TENSE_CONTRASTS, TENSE_MATRIX } from '../src/data/tenseMatrix.ts';
import { MILITARY_ACRONYMS, NAVAL_COMMAND_PHRASES, NAVY_RANKS } from '../src/data/navyReference.ts';
import { VIDEO_UNITS } from '../src/data/videos.ts';
import type { VideoTranscript } from '../src/types/curriculum.ts';
import { computeBookIndex } from './book-index.ts';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`❌ 驗證失敗：${message}`);
    process.exit(1);
  }
}

console.log('🔍 開始驗證航向雙語 ALC Books 1–30 實體課本級全套資料...');

assert(ALL_BOOKS.length === 12, `預期初級班 12 冊，實際 ${ALL_BOOKS.length}`);
assert(LEVEL_III_BOOKS.length === 6, `預期儲備班 6 冊 (B13–18)，實際 ${LEVEL_III_BOOKS.length}`);
assert(LEVEL_IV_BOOKS.length === 6, `預期精進班 L4 6 冊 (B19–24)，實際 ${LEVEL_IV_BOOKS.length}`);
assert(LEVEL_V_BOOKS.length === 6, `預期精進班 L5 6 冊 (B25–30)，實際 ${LEVEL_V_BOOKS.length}`);
assert(ALL_ADVANCED_BOOKS.length === 18, `預期中高階 18 冊，實際 ${ALL_ADVANCED_BOOKS.length}`);

const seenBookIds = new Set<number>();
const seenVocabIds = new Set<string>();
const seenQuizIds = new Set<string>();
const seenLessonIds = new Set<string>();
const seenPatternIds = new Set<string>();
const seenReadingIds = new Set<string>();
const seenListeningIds = new Set<string>();
const seenDrillIds = new Set<string>();
const seenIdiomIds = new Set<string>();

for (const book of ALL_BOOKS) {
  assert(!seenBookIds.has(book.id), `重複的 bookId: ${book.id}`);
  seenBookIds.add(book.id);
  assert(book.lessons.length === 4, `Book ${book.id} 應有 4 課`);
  for (const lesson of book.lessons) {
    assert(!seenLessonIds.has(lesson.id), `重複的 lessonId: ${lesson.id}`);
    seenLessonIds.add(lesson.id);
    assert(lesson.patterns.length >= 2, `${lesson.id} 句型少於 2 組`);
    for (const pattern of lesson.patterns) {
      assert(!seenPatternIds.has(pattern.id), `重複的 patternId: ${pattern.id}`);
      seenPatternIds.add(pattern.id);
    }
  }
  assert(book.vocabulary.length >= 25, `Book ${book.id} 單字數 ${book.vocabulary.length} < 25`);
  for (const v of book.vocabulary) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
  }
  assert(book.quizzes.length === 10, `Book ${book.id} 測驗題數應為 10`);
  for (const q of book.quizzes) {
    assert(!seenQuizIds.has(q.id), `重複的 quizId: ${q.id}`);
    seenQuizIds.add(q.id);
    assert(q.options.length === 4 && q.correctIndex >= 0 && q.correctIndex <= 3, `${q.id} 選項或索引無效`);
  }
}

for (const adv of ALL_ADVANCED_BOOKS) {
  assert(!seenBookIds.has(adv.id), `重複的 bookId: ${adv.id}`);
  seenBookIds.add(adv.id);
  for (const p of adv.patterns) {
    assert(!seenPatternIds.has(p.id), `重複的 patternId: ${p.id}`);
    seenPatternIds.add(p.id);
  }
  for (const v of adv.vocabulary) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
  }
  assert(adv.quizzes.length === 15, `Book ${adv.id} 應有 15 題`);
  for (const q of adv.quizzes) {
    assert(!seenQuizIds.has(q.id), `重複的 quizId: ${q.id}`);
    seenQuizIds.add(q.id);
    assert(q.options.length === 4 && q.correctIndex >= 0 && q.correctIndex <= 3, `${q.id} 選項或索引無效`);
  }

  const up = getAdvancedUpgrade(adv.id);
  assert(Boolean(up), `Book ${adv.id} 缺少完整 4 課升級資料`);
  assert(up!.lessons.length === 4, `Book ${adv.id} 升級後應有 4 課`);
  assert(up!.dialogue.length === 8, `Book ${adv.id} 應有 8 輪情境對話`);
  assert(up!.extraVocab.length === 8, `Book ${adv.id} 應有 8 個擴充單字`);
  for (const lesson of up!.lessons) {
    assert(!seenLessonIds.has(lesson.id), `重複的 lessonId: ${lesson.id}`);
    seenLessonIds.add(lesson.id);
    assert(lesson.patterns.length >= 2, `${lesson.id} 句型少於 2 組`);
    for (const pattern of lesson.patterns) {
      assert(!seenPatternIds.has(pattern.id), `重複的 patternId: ${pattern.id}`);
      seenPatternIds.add(pattern.id);
    }
  }
  for (const v of up!.extraVocab) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
  }
  const advRaw = JSON.stringify(adv) + JSON.stringify(up);
  assert(!advRaw.includes('**') && !advRaw.includes('`'), `Book ${adv.id} 進階教材含殘留 Markdown 標記`);
}

assert(ALL_ENRICHMENTS.length === 30, `預期 30 冊擴充模組，實際 ${ALL_ENRICHMENTS.length}`);
for (let id = 1; id <= 30; id += 1) {
  const enr = getBookEnrichment(id);
  assert(Boolean(enr), `缺少 Book ${id} 擴充模組`);
  const r = enr!.reading;
  assert(!seenReadingIds.has(r.id), `重複的 readingId: ${r.id}`);
  seenReadingIds.add(r.id);
  assert(r.paragraphs.length >= 2, `Book ${id} 閱讀課文少於 2 段`);
  assert(r.glossaryTerms.length >= 5, `Book ${id} 高亮詞少於 5 個`);
  assert(r.questions.length === 4, `Book ${id} 閱讀題數應為 4`);
  const rawText = JSON.stringify(enr);
  assert(!rawText.includes('**') && !rawText.includes('`'), `Book ${id} 擴充資料含殘留 Markdown 標記`);

  assert(enr!.listening.length === 5, `Book ${id} 聽力題數應為 5，實際 ${enr!.listening.length}`);
  for (const ls of enr!.listening) {
    assert(!seenListeningIds.has(ls.id), `重複的 listeningId: ${ls.id}`);
    seenListeningIds.add(ls.id);
    assert(ls.options.length === 4 && ls.correctIndex >= 0 && ls.correctIndex <= 3, `${ls.id} 無效選項`);
  }

  assert(enr!.drills.length === 6, `Book ${id} 文法操練應為 6，實際 ${enr!.drills.length}`);
  for (const dr of enr!.drills) {
    assert(!seenDrillIds.has(dr.id), `重複的 drillId: ${dr.id}`);
    seenDrillIds.add(dr.id);
    assert(dr.acceptedAnswers.length >= 1, `${dr.id} 缺少參考答案`);
  }

  assert(enr!.idioms.length === 4, `Book ${id} 片語詞族應為 4，實際 ${enr!.idioms.length}`);
  for (const idm of enr!.idioms) {
    assert(!seenIdiomIds.has(idm.id), `重複的 idiomId: ${idm.id}`);
    seenIdiomIds.add(idm.id);
  }
}

assert(CURRICULUM_STATS.totalLessons === 120, `總課數應為 120，實際 ${CURRICULUM_STATS.totalLessons}`);
assert(ALL_READINGS.length === 30, `總閱讀課文應為 30，實際 ${ALL_READINGS.length}`);
assert(ALL_LISTENING_ITEMS.length === 150, `總聽力題應為 150，實際 ${ALL_LISTENING_ITEMS.length}`);
assert(ALL_DRILL_ITEMS.length === 180, `總操練題應為 180，實際 ${ALL_DRILL_ITEMS.length}`);
assert(ALL_IDIOMS.length === 120, `總片語詞族應為 120，實際 ${ALL_IDIOMS.length}`);
assert(ALL_VOCAB.length === 672, `總單字數應為 672，實際 ${ALL_VOCAB.length}`);
assert(ALL_QUIZZES.length === 390, `總題數應為 390，實際 ${ALL_QUIZZES.length}`);
assert(CURRICULUM_STATS.totalDialogues === 30, `總對話段數應為 30，實際 ${CURRICULUM_STATS.totalDialogues}`);
assert(buildPlacementExam().length === 24, '24 題分級前測題數不正確');
assert(TENSE_MATRIX.length >= 12 && TENSE_CONTRASTS.length >= 6 && NAVY_RANKS.length === 19, '參考表數量異常');
assert(MILITARY_ACRONYMS.length >= 24 && NAVAL_COMMAND_PHRASES.length >= 12, '縮寫與口令數量異常');

const quizIds = new Set(ALL_QUIZZES.map((q) => q.id));

// 測驗會打亂選項順序，解說不能用位置或字母指稱選項
const OPTION_POSITION = /選項 ?[A-D]|第[一二三四]個選項|[前後]兩個選項|最後一個選項|第[一二三四][個句](?:沒有|少了|多了|的|動詞|用錯)|\bOption [A-D]\b/;
for (const q of [...ALL_QUIZZES, ...VIDEO_UNITS.flatMap((v) => v.quizzes)]) {
  assert(
    !OPTION_POSITION.test(`${q.explanationEn} ${q.explanationZh}`),
    `${q.id} 解說用位置或字母指稱選項，請改成引用選項原文`
  );
}

const videoBookIds = new Set<number>();
for (const v of VIDEO_UNITS) {
  assert(v.bookId >= 1 && v.bookId <= 30 && !videoBookIds.has(v.bookId), `${v.id} 冊別無效或重複`);
  videoBookIds.add(v.bookId);
  assert(v.quizzes.length === 5, `${v.id} 小測驗應為 5 題，實際 ${v.quizzes.length}`);
  for (const q of v.quizzes) {
    assert(!quizIds.has(q.id), `重複的 quizId: ${q.id}`);
    quizIds.add(q.id);
    assert(q.bookId === v.bookId && new Set(q.options).size === 4, `${q.id} 冊別不符或選項重複`);
  }

  const file = new URL(`../public/video/b${String(v.bookId).padStart(2, '0')}.json`, import.meta.url);
  if (!v.youtubeId) continue;
  assert(/^[\w-]{11}$/.test(v.youtubeId), `${v.id} YouTube 編號格式錯誤：${v.youtubeId}`);
  assert(v.durationSec > 0, `${v.id} 缺少片長`);
  assert(existsSync(file), `${v.id} 已上線但缺少逐字稿檔，請執行 scripts/build-video-unit.py`);
  const { segments, lines } = JSON.parse(readFileSync(file, 'utf-8')) as VideoTranscript;
  assert(segments.length >= 2 && lines.length >= 1, `${v.id} 小節或逐字稿是空的`);
  for (const [name, items] of [['小節', segments], ['逐字稿', lines]] as const) {
    items.forEach((item, i) => {
      assert(i === 0 || item.t > items[i - 1].t, `${v.id} ${name}第 ${i + 1} 項時間沒有遞增`);
      assert(item.t >= 0 && item.t < v.durationSec, `${v.id} ${name}第 ${i + 1} 項超出片長`);
    });
  }
  lines.forEach((l, i) => {
    assert(l.end > l.t, `${v.id} 逐字稿第 ${i + 1} 句結束時間早於開始`);
    assert(Boolean(l.zh || l.en), `${v.id} 逐字稿第 ${i + 1} 句沒有文字`);
  });
}

assert(
  readFileSync(new URL('../src/data/bookIndex.json', import.meta.url), 'utf-8') === computeBookIndex(),
  '首頁書目索引與教材不一致，請執行 npm run build:index'
);

console.log('✅ 所有 Books 1–30 實體課本級資料驗證全部通過！');
console.table({
  總冊數: CURRICULUM_STATS.totalBooks,
  總課數: CURRICULUM_STATS.totalLessons,
  核心句型總數: CURRICULUM_STATS.totalPatterns,
  成篇閱讀課文: CURRICULUM_STATS.totalReadings,
  閱讀理解題數: CURRICULUM_STATS.totalReadingQuestions,
  ALCPT聽力題數: CURRICULUM_STATS.totalListening,
  互動文法操練: CURRICULUM_STATS.totalDrills,
  情境對話段數: CURRICULUM_STATS.totalDialogues,
  情境對話輪數: CURRICULUM_STATS.totalDialogueTurns,
  軍用單字總數: CURRICULUM_STATS.totalVocab,
  海軍特化單字: CURRICULUM_STATS.totalNavyVocab,
  片語詞族卡數: CURRICULUM_STATS.totalIdioms,
  三班選擇題庫: CURRICULUM_STATS.totalQuizzes,
  初級班題庫: TRACK_QUIZZES.basic.length,
  儲備班題庫: TRACK_QUIZZES.reserve.length,
  精進班題庫: TRACK_QUIZZES.advanced.length,
});
