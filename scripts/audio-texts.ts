/**
 * 列出某一冊要配音的文字（JSON，給 build-audio.py 用）。
 * 用法：npx tsx scripts/audio-texts.ts 1（0＝軍階、縮寫例句、口令、時態對照）
 * 不含 ALCPT 官方題本：官方試題只留在本機，不產生音檔。
 */
import { ALL_QUIZZES, ALL_VOCAB, getBookById } from '../src/data/books/index.ts';
import { ALL_ADVANCED_BOOKS } from '../src/data/advanced/index.ts';
import { getAdvancedUpgrade, getBookEnrichment } from '../src/data/enrichment/index.ts';
import { MILITARY_ACRONYMS, NAVAL_COMMAND_PHRASES, NAVY_RANKS } from '../src/data/navyReference.ts';
import { TENSE_CONTRASTS, TENSE_MATRIX } from '../src/data/tenseMatrix.ts';
import { audioId, cleanSpeechText, speakerRoles, type VoiceRole } from '../src/utils/audioKey.ts';

const bookId = Number(process.argv[2]);
if (!(bookId >= 0 && bookId <= 30)) throw new Error(`冊別要介於 0–30：${process.argv[2]}`);
const advanced = ALL_ADVANCED_BOOKS.find((b) => b.id === bookId);
const upgrade = getAdvancedUpgrade(bookId);
const enrichment = getBookEnrichment(bookId);
const source = bookId === 0 ? { lessons: [], dialogue: [] } : advanced ? upgrade : getBookById(bookId);
const lessons = source?.lessons ?? [];
const dialogue = source?.dialogue ?? [];
const patterns = [...(advanced?.patterns ?? []), ...lessons.flatMap((l) => l.patterns)];

const items = new Map<string, { id: string; role: VoiceRole; kind: string; text: string }>();
const add = (kind: string, text: string, role: VoiceRole = 'heart') => {
  const id = audioId(text, role);
  if (text.trim() && !items.has(id)) items.set(id, { id, role, kind, text: cleanSpeechText(text) });
};

for (const v of ALL_VOCAB.filter((x) => x.bookId === bookId)) {
  add('單字', v.word);
  add('例句', v.exampleEn);
  add('單字中譯', v.meaningZh, 'zh');
  add('例句翻譯', v.exampleZh, 'zh');
}
for (const p of patterns) {
  for (const t of [p.affirmative, p.negative, p.question, p.shortAnswer]) add('句型', t);
}
const roles = speakerRoles(dialogue.map((t) => t.speaker));
dialogue.forEach((t, i) => add('對話', t.lineEn, roles[i]));
for (const q of ALL_QUIZZES.filter((x) => x.bookId === bookId)) add('題幹', q.stemEn);
for (const p of enrichment?.reading.paragraphs ?? []) add('閱讀', p.en);
for (const g of enrichment?.reading.glossaryTerms ?? []) add('閱讀詞彙', g.term);
for (const item of enrichment?.listening ?? []) {
  const r = speakerRoles(item.scriptTurns.map((t) => t.speaker));
  item.scriptTurns.forEach((t, i) => add('聽力', t.textEn, r[i]));
  add('聽力問題', item.questionEn);
}
for (const c of enrichment?.idioms ?? []) {
  add('慣用語', c.phrase);
  add('慣用語例句', c.exampleEn);
}
for (const t of TENSE_MATRIX.filter((x) => x.bookId === bookId)) add('時態例句', t.militaryExampleEn);

if (bookId === 0) {
  for (const r of NAVY_RANKS) add('軍階', r.usTitleEn);
  for (const a of MILITARY_ACRONYMS) add('縮寫例句', a.exampleEn);
  for (const c of NAVAL_COMMAND_PHRASES) add('口令', c.phraseEn);
  for (const t of TENSE_CONTRASTS) for (const s of [t.leftExampleEn, t.rightExampleEn]) add('時態對照', s);
}

process.stdout.write(JSON.stringify([...items.values()], null, 1));
