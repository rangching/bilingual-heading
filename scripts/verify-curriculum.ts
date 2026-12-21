import { ALL_BOOKS, ALL_QUIZZES, ALL_VOCAB, CURRICULUM_STATS } from '../src/data/books/index.ts';
import { TENSE_CONTRASTS, TENSE_MATRIX } from '../src/data/tenseMatrix.ts';
import { MILITARY_ACRONYMS, NAVAL_COMMAND_PHRASES, NAVY_RANKS } from '../src/data/navyReference.ts';

function assert(condition: boolean, message: string): void {
  if (!condition) {
    console.error(`❌ 驗證失敗：${message}`);
    process.exit(1);
  }
}

console.log('🔍 開始驗證 ROCNA × DLIELC ALC Book 1–12 資料完整性...');

assert(ALL_BOOKS.length === 12, `預期 12 冊，實際 ${ALL_BOOKS.length}`);

const seenBookIds = new Set<number>();
const seenVocabIds = new Set<string>();
const seenQuizIds = new Set<string>();
const seenLessonIds = new Set<string>();
const seenPatternIds = new Set<string>();

for (const book of ALL_BOOKS) {
  assert(!seenBookIds.has(book.id), `重複的 bookId: ${book.id}`);
  seenBookIds.add(book.id);

  assert(book.lessons.length === 4, `Book ${book.id} 應有 4 課，實際 ${book.lessons.length}`);
  const patternCount = book.lessons.reduce((sum, l) => sum + l.patterns.length, 0);
  assert(patternCount >= 8, `Book ${book.id} 句型數 ${patternCount} < 8`);

  for (const lesson of book.lessons) {
    assert(!seenLessonIds.has(lesson.id), `重複的 lessonId: ${lesson.id}`);
    seenLessonIds.add(lesson.id);
    assert(lesson.patterns.length >= 2, `${lesson.id} 句型少於 2 組`);
    assert(lesson.objectivesEn.length >= 2, `${lesson.id} 教學目標少於 2 條`);
    for (const pattern of lesson.patterns) {
      assert(!seenPatternIds.has(pattern.id), `重複的 patternId: ${pattern.id}`);
      seenPatternIds.add(pattern.id);
      assert(Boolean(pattern.formula && pattern.explanationZh && pattern.pitfallZh), `${pattern.id} 欄位不完整`);
    }
  }

  assert(book.vocabulary.length >= 25, `Book ${book.id} 單字數 ${book.vocabulary.length} < 25`);
  const navyCount = book.vocabulary.filter((v) => v.isNavySpecial).length;
  assert(navyCount >= 4, `Book ${book.id} 海軍特化單字數 ${navyCount} < 4`);
  for (const v of book.vocabulary) {
    assert(!seenVocabIds.has(v.id), `重複的 vocabId: ${v.id}`);
    seenVocabIds.add(v.id);
    assert(Boolean(v.word && v.ipa && v.meaningZh && v.exampleEn && v.exampleZh), `${v.id} 單字欄位不完整`);
  }

  assert(book.dialogue.length >= 6, `Book ${book.id} 對話輪數 ${book.dialogue.length} < 6`);
  assert(book.quizzes.length === 10, `Book ${book.id} 測驗題數應為 10，實際 ${book.quizzes.length}`);
  for (const q of book.quizzes) {
    assert(!seenQuizIds.has(q.id), `重複的 quizId: ${q.id}`);
    seenQuizIds.add(q.id);
    assert(q.options.length === 4, `${q.id} 選項數應為 4`);
    assert(q.correctIndex >= 0 && q.correctIndex <= 3, `${q.id} correctIndex 無效: ${q.correctIndex}`);
    assert(Boolean(q.explanationZh && q.explanationEn), `${q.id} 缺乏詳解`);
  }
}

assert(CURRICULUM_STATS.totalLessons === 48, `總課數應為 48，實際 ${CURRICULUM_STATS.totalLessons}`);
assert(CURRICULUM_STATS.totalPatterns >= 100, `總句型數 ${CURRICULUM_STATS.totalPatterns} < 100`);
assert(ALL_VOCAB.length >= 300, `總單字數 ${ALL_VOCAB.length} < 300`);
assert(CURRICULUM_STATS.totalNavyVocab >= 50, `海軍特化單字 ${CURRICULUM_STATS.totalNavyVocab} < 50`);
assert(ALL_QUIZZES.length === 120, `總題數應為 120，實際 ${ALL_QUIZZES.length}`);

assert(TENSE_MATRIX.length >= 12, `時態矩陣應 >= 12，實際 ${TENSE_MATRIX.length}`);
assert(TENSE_CONTRASTS.length >= 6, `易混淆時態對照應 >= 6，實際 ${TENSE_CONTRASTS.length}`);

const officers = NAVY_RANKS.filter((r) => r.group === 'officer');
const enlisted = NAVY_RANKS.filter((r) => r.group === 'enlisted');
assert(officers.length === 10, `軍官軍階應為 10 (O-1~O-10)，實際 ${officers.length}`);
assert(enlisted.length === 9, `士官兵軍階應為 9 (E-1~E-9)，實際 ${enlisted.length}`);
assert(MILITARY_ACRONYMS.length >= 24, `軍事縮寫應 >= 24，實際 ${MILITARY_ACRONYMS.length}`);
assert(NAVAL_COMMAND_PHRASES.length >= 12, `海軍常用口令應 >= 12，實際 ${NAVAL_COMMAND_PHRASES.length}`);

console.log('✅ 所有驗證全部通過！');
console.table({
  冊數: CURRICULUM_STATS.totalBooks,
  總課數: CURRICULUM_STATS.totalLessons,
  核心句型數: CURRICULUM_STATS.totalPatterns,
  總單字數: CURRICULUM_STATS.totalVocab,
  海軍特化單字數: CURRICULUM_STATS.totalNavyVocab,
  對話總輪數: CURRICULUM_STATS.totalDialogueTurns,
  測驗總題數: CURRICULUM_STATS.totalQuizzes,
  時態矩陣列數: TENSE_MATRIX.length,
  易混淆對照組數: TENSE_CONTRASTS.length,
  海軍軍階數: NAVY_RANKS.length,
  軍事縮寫數: MILITARY_ACRONYMS.length,
  海軍口令數: NAVAL_COMMAND_PHRASES.length,
});
