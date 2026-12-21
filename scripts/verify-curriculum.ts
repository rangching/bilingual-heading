import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  ALL_QUIZZES,
  ALL_VOCAB,
  CURRICULUM_STATS,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  TRACK_QUIZZES,
  buildPlacementExam,
} from '../src/data/books/index.ts';
import { TENSE_CONTRASTS, TENSE_MATRIX } from '../src/data/tenseMatrix.ts';
import { MILITARY_ACRONYMS, NAVAL_COMMAND_PHRASES, NAVY_RANKS } from '../src/data/navyReference.ts';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`❌ 驗證失敗：${message}`);
    process.exit(1);
  }
}

console.log('🔍 開始驗證 ROCNA × DLIELC ALC Books 1–24（三班分級）資料完整性...');

assert(ALL_BOOKS.length === 12, `預期初級班 12 冊，實際 ${ALL_BOOKS.length}`);
assert(LEVEL_III_BOOKS.length === 6, `預期儲備班 6 冊 (B13–18)，實際 ${LEVEL_III_BOOKS.length}`);
assert(LEVEL_IV_BOOKS.length === 6, `預期精進班 6 冊 (B19–24)，實際 ${LEVEL_IV_BOOKS.length}`);
assert(ALL_ADVANCED_BOOKS.length === 12, `預期中高階 12 冊，實際 ${ALL_ADVANCED_BOOKS.length}`);

const seenBookIds = new Set<number>();
const seenVocabIds = new Set<string>();
const seenQuizIds = new Set<string>();
const seenLessonIds = new Set<string>();
const seenPatternIds = new Set<string>();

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
      assert(Boolean(pattern.formula && pattern.explanationZh && pattern.pitfallZh), `${pattern.id} 欄位不完整`);
    }
  }
  assert(book.vocabulary.length >= 25, `Book ${book.id} 單字數 ${book.vocabulary.length} < 25`);
  for (const v of book.vocabulary) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
    assert(Boolean(v.word && v.ipa && v.meaningZh && v.exampleEn && v.exampleZh), `${v.id} 單字欄位不完整`);
  }
  assert(book.quizzes.length === 10, `Book ${book.id} 測驗題數應為 10，實際 ${book.quizzes.length}`);
  for (const q of book.quizzes) {
    assert(!seenQuizIds.has(q.id), `重複的 quizId: ${q.id}`);
    seenQuizIds.add(q.id);
    assert(q.options.length === 4, `${q.id} 選項數應為 4`);
    assert(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.id} correctIndex 無效`);
    assert(Boolean(q.explanationZh && q.explanationEn), `${q.id} 缺乏詳解`);
  }
}

for (const adv of ALL_ADVANCED_BOOKS) {
  assert(!seenBookIds.has(adv.id), `重複的 bookId: ${adv.id}`);
  seenBookIds.add(adv.id);
  assert(adv.patterns.length === 3, `Book ${adv.id} 應有 3 組句型，實際 ${adv.patterns.length}`);
  for (const p of adv.patterns) {
    assert(!seenPatternIds.has(p.id), `重複的 patternId: ${p.id}`);
    seenPatternIds.add(p.id);
    assert(Boolean(p.formula && p.explanationZh && p.pitfallZh), `${p.id} 欄位不完整`);
    assert(!p.explanationZh.includes('**') && !p.explanationZh.includes('`'), `${p.id} 含殘留 Markdown 標記`);
  }
  assert(adv.vocabulary.length === 12, `Book ${adv.id} 應有 12 個單字，實際 ${adv.vocabulary.length}`);
  const navyCnt = adv.vocabulary.filter((v) => v.isNavySpecial).length;
  assert(navyCnt >= 3, `Book ${adv.id} 海軍特化單字數 ${navyCnt} < 3`);
  for (const v of adv.vocabulary) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
    assert(Boolean(v.word && v.ipa && v.meaningZh && v.exampleEn && v.exampleZh), `${v.id} 單字欄位不完整`);
  }
  assert(adv.quizzes.length === 15, `Book ${adv.id} 應有 15 題，實際 ${adv.quizzes.length}`);
  for (const q of adv.quizzes) {
    assert(!seenQuizIds.has(q.id), `重複的 quizId: ${q.id}`);
    seenQuizIds.add(q.id);
    assert(q.options.length === 4, `${q.id} 選項數應為 4`);
    assert(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.id} correctIndex 無效`);
    assert(Boolean(q.explanationZh && q.explanationEn), `${q.id} 缺乏詳解`);
    assert(!q.stemEn.includes('**') && !q.explanationZh.includes('`'), `${q.id} 含殘留 Markdown 標記`);
  }
}

assert(TRACK_QUIZZES.basic.length === 120, `初級班題庫應為 120，實際 ${TRACK_QUIZZES.basic.length}`);
assert(TRACK_QUIZZES.reserve.length === 90, `儲備班題庫應為 90，實際 ${TRACK_QUIZZES.reserve.length}`);
assert(TRACK_QUIZZES.advanced.length === 90, `精進班題庫應為 90，實際 ${TRACK_QUIZZES.advanced.length}`);
assert(ALL_QUIZZES.length === 300, `全平台總題數應為 300，實際 ${ALL_QUIZZES.length}`);
assert(ALL_VOCAB.length === 456, `全平台總單字應為 456，實際 ${ALL_VOCAB.length}`);
assert(buildPlacementExam().length === 24, '24 題分級前測題數不正確');
assert(TENSE_MATRIX.length >= 12, '時態矩陣不足 12');
assert(TENSE_CONTRASTS.length >= 6, '易混淆對照不足 6');
assert(NAVY_RANKS.length === 19, '海軍軍階不足 19');
assert(MILITARY_ACRONYMS.length >= 24, '軍事縮寫不足 24');
assert(NAVAL_COMMAND_PHRASES.length >= 12, '海軍口令不足 12');

console.log('✅ 所有 Books 1–24 驗證全部通過！');
console.table({
  總冊數: CURRICULUM_STATS.totalBooks,
  基礎課數: CURRICULUM_STATS.totalLessons,
  核心句型數: CURRICULUM_STATS.totalPatterns,
  總單字數: CURRICULUM_STATS.totalVocab,
  海軍特化單字數: CURRICULUM_STATS.totalNavyVocab,
  總測驗題數: CURRICULUM_STATS.totalQuizzes,
  初級班題數: TRACK_QUIZZES.basic.length,
  儲備班題數: TRACK_QUIZZES.reserve.length,
  精進班題數: TRACK_QUIZZES.advanced.length,
  分級前測題數: buildPlacementExam().length,
});
