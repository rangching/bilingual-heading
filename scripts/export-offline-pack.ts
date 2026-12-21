import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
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
  TRACK_META,
  TRACK_QUIZZES,
  getAdvancedUpgrade,
  getBookEnrichment,
  getQuestionTrack,
} from '../src/data/books/index.ts';
import { DEFAULT_SCHOOL_CONFIG } from '../src/data/demoAnalytics.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, '../../exports');

mkdirSync(outDir, { recursive: true });
for (const file of readdirSync(outDir)) {
  if (file.startsWith('ROCNA_ALC_Books1-24_')) {
    rmSync(path.join(outDir, file));
  }
}

function escapeCsvCell(value: string): string {
  const cleaned = value.replace(/\r?\n/g, ' ').trim();
  if (cleaned.includes(',') || cleaned.includes('"')) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

function sanitizeTsv(value: string): string {
  return value.replace(/\t|\r?\n/g, ' ').trim();
}

function trackLabelZh(bookId: number): string {
  const tier = getQuestionTrack(bookId);
  return TRACK_META[tier].labelZh;
}

// 1. 全部單字 Excel UTF-8 BOM CSV
const vocabHeader = [
  'Track',
  'ID',
  'Book',
  'Lesson',
  'Word',
  'POS',
  'IPA',
  'MeaningZh',
  'DefinitionEn',
  'Category',
  'NavySpecial',
  'Collocations',
  'ExampleEn',
  'ExampleZh',
];

const sortedVocab = [...ALL_VOCAB].sort((a, b) => a.bookId - b.bookId || a.lessonNumber - b.lessonNumber || a.id.localeCompare(b.id));
const vocabRows = sortedVocab.map((item) =>
  [
    trackLabelZh(item.bookId),
    item.id,
    `Book ${String(item.bookId).padStart(2, '0')}`,
    `L${item.lessonNumber}`,
    item.word,
    item.pos,
    item.ipa,
    item.meaningZh,
    item.definitionEn,
    item.category,
    item.isNavySpecial ? 'YES' : 'NO',
    item.collocations.join('; '),
    item.exampleEn,
    item.exampleZh,
  ]
    .map((cell) => escapeCsvCell(String(cell)))
    .join(',')
);

const vocabCsv = `\uFEFF${[vocabHeader.join(','), ...vocabRows].join('\r\n')}`;
const vocabCsvPath = path.join(outDir, `ROCNA_ALC_Books1-30_單字表_${sortedVocab.length}詞.csv`);
writeFileSync(vocabCsvPath, vocabCsv, 'utf-8');

// 2. Anki 牌組 TSV
const ankiRows = sortedVocab.map((item) => {
  const tier = getQuestionTrack(item.bookId);
  const front = `${item.word} (${item.pos})`;
  const back = `${item.meaningZh} — ${item.definitionEn}`;
  const pron = `${item.ipa} | Collocations: ${item.collocations.join(', ')}`;
  const example = `${item.exampleEn} (${item.exampleZh})`;
  const tags = [
    'ROCNA',
    'DLIELC',
    `Track_${tier}`,
    `ALC_Book${String(item.bookId).padStart(2, '0')}`,
    `Lesson${item.lessonNumber}`,
    item.isNavySpecial ? 'NavySpecial' : 'JointMilitary',
  ].join(' ');
  return [front, back, pron, example, tags].map(sanitizeTsv).join('\t');
});

const ankiTsv = `#separator:tab\n#html:false\n#tags column:5\n${ankiRows.join('\n')}\n`;
const ankiPath = path.join(outDir, 'ROCNA_ALC_Books1-30_Anki牌組.tsv');
writeFileSync(ankiPath, ankiTsv, 'utf-8');

// 3. 全套 30 冊結構化 JSON
const fullJsonPayload = {
  meta: {
    title: '中華民國海軍軍官學校 × DLIELC ALC Books 1–30 完整課程資產包',
    edition: 'ALC 2nd Edition Aligned (Level I–V)',
    exportedAt: new Date().toISOString(),
    stats: CURRICULUM_STATS,
    placementConfig: {
      tracks: TRACK_META,
      defaultCutoffs: {
        eclPassThreshold: DEFAULT_SCHOOL_CONFIG.eclPassThreshold,
        reserveCutoff: DEFAULT_SCHOOL_CONFIG.reserveCutoff,
        advancedCutoff: DEFAULT_SCHOOL_CONFIG.advancedCutoff,
      },
    },
  },
  basicBooks: ALL_BOOKS,
  advancedBooks: ALL_ADVANCED_BOOKS.map((book) => ({
    ...book,
    upgrade: getAdvancedUpgrade(book.id) ?? null,
  })),
  enrichments: ALL_ENRICHMENTS,
  totals: {
    readings: ALL_READINGS.length,
    listening: ALL_LISTENING_ITEMS.length,
    drills: ALL_DRILL_ITEMS.length,
    idioms: ALL_IDIOMS.length,
    vocab: ALL_VOCAB.length,
    quizzes: ALL_QUIZZES.length,
  },
};

const jsonPath = path.join(outDir, 'ROCNA_ALC_Books1-30_全套教材資料.json');
writeFileSync(jsonPath, JSON.stringify(fullJsonPayload, null, 2), 'utf-8');

// 4. 課程與三班總覽 Markdown
const mdLines: string[] = [
  '# 中華民國海軍軍官學校 × DLIELC ALC Books 1–30 課程與三班總覽',
  '',
  `> 匯出時間：${new Date().toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })}`,
  '> 線上平台：https://rangching.github.io/rocna-alc-academy/',
  '> GitHub 倉庫：https://github.com/rangching/rocna-alc-academy',
  '',
  '## 一、三班分級與前測切點',
  '',
  '| 班別 | 對應冊別 | 目標分數帶 | 自動分級預設切點 | 題庫題數 |',
  '| :--- | :--- | :--- | :--- | :---: |',
  `| **初級班（Basic）** | Books 1–12（Level I–II） | \`${TRACK_META.basic.eclRange}\` | 前測 \`< ${DEFAULT_SCHOOL_CONFIG.reserveCutoff}\` | ${TRACK_QUIZZES.basic.length} 題 |`,
  `| **儲備班（Reserve）** | Books 13–18（Level III） | \`${TRACK_META.reserve.eclRange}\` | 前測 \`${DEFAULT_SCHOOL_CONFIG.reserveCutoff}–${DEFAULT_SCHOOL_CONFIG.advancedCutoff - 1}\` | ${TRACK_QUIZZES.reserve.length} 題 |`,
  `| **精進班（Advanced）** | Books 19–30（Level IV–V） | \`${TRACK_META.advanced.eclRange}\` | 前測 \`≥ ${DEFAULT_SCHOOL_CONFIG.advancedCutoff}\` | ${TRACK_QUIZZES.advanced.length} 題 |`,
  '',
  `- 校方預設及格達標線：\`ECL ${DEFAULT_SCHOOL_CONFIG.eclPassThreshold}\` 分（可於「教官後台 → 校方設定與報表匯出」即時調整）。`,
  '- 銜接區說明：前測 `35–40` 分為初級班與儲備班銜接重疊區（系統預設推薦儲備班，亦可依基礎需求先修初級班）；`61–64` 分已逼近精進班門檻，建議精熟後向上跨級挑戰。',
  '',
  '## 二、全套課程數據總覽',
  '',
  `- 總冊數 / 總課數：**${CURRICULUM_STATS.totalBooks} 冊 × ${CURRICULUM_STATS.totalLessons} 課**`,
  `- 核心句型結構：**${CURRICULUM_STATS.totalPatterns} 組**`,
  `- 成篇閱讀課文：**${CURRICULUM_STATS.totalReadings} 篇（${CURRICULUM_STATS.totalReadingQuestions} 題閱讀理解）**`,
  `- ALCPT 聽力專訓：**${CURRICULUM_STATS.totalListening} 題**`,
  `- 互動文法操練：**${CURRICULUM_STATS.totalDrills} 題**`,
  `- 情境對話：**${CURRICULUM_STATS.totalDialogues} 段（${CURRICULUM_STATS.totalDialogueTurns} 輪）**`,
  `- 軍用單字 / 海軍特化：**${CURRICULUM_STATS.totalVocab} 詞（含 ${CURRICULUM_STATS.totalNavyVocab} 個海軍特化詞）**`,
  `- 片語詞族卡：**${CURRICULUM_STATS.totalIdioms} 組**`,
  `- 三班選擇題庫：**${CURRICULUM_STATS.totalQuizzes} 題**`,
  '',
  '## 三、全 30 冊與 120 課目錄',
  '',
];

for (const book of ALL_BOOKS) {
  const enr = getBookEnrichment(book.id);
  mdLines.push(
    `### Book ${String(book.id).padStart(2, '0')}｜${book.titleEn}（${book.titleZh}）`
  );
  mdLines.push(
    `- **班別**：初級班（Level ${book.level}）｜**目標**：\`ECL ${book.eclTarget}\`｜**核心時態**：${book.primaryTense}`
  );
  mdLines.push(
    `- **資源**：單字 ${book.vocabulary.length} 詞 · 閱讀 ${enr?.reading.questions.length ?? 0} 題 · 聽力 ${enr?.listening.length ?? 0} 題 · 操練 ${enr?.drills.length ?? 0} 題 · 測驗 ${book.quizzes.length} 題`
  );
  for (const lesson of book.lessons) {
    mdLines.push(`  - L${lesson.lessonNumber}：${lesson.titleEn} — ${lesson.titleZh}`);
  }
  mdLines.push('');
}

for (const book of ALL_ADVANCED_BOOKS) {
  const up = getAdvancedUpgrade(book.id);
  const enr = getBookEnrichment(book.id);
  const trackText =
    book.track === 'reserve'
      ? '儲備班（Level III）'
      : book.level === 5
      ? '精進班（Level V 高標衝刺）'
      : '精進班（Level IV）';
  mdLines.push(
    `### Book ${String(book.id).padStart(2, '0')}｜${book.titleEn}（${book.titleZh}）`
  );
  mdLines.push(
    `- **班別**：${trackText}｜**目標**：\`ECL ${book.eclTarget}\`｜**核心時態**：${book.primaryTense}`
  );
  mdLines.push(
    `- **資源**：單字 ${book.vocabulary.length + (up?.extraVocab.length ?? 0)} 詞 · 閱讀 ${enr?.reading.questions.length ?? 0} 題 · 聽力 ${enr?.listening.length ?? 0} 題 · 操練 ${enr?.drills.length ?? 0} 題 · 測驗 ${book.quizzes.length} 題`
  );
  if (up) {
    for (const lesson of up.lessons) {
      mdLines.push(`  - L${lesson.lessonNumber}：${lesson.titleEn} — ${lesson.titleZh}`);
    }
  }
  mdLines.push('');
}

const mdPath = path.join(outDir, 'ROCNA_ALC_Books1-30_課程與三班總覽.md');
writeFileSync(mdPath, mdLines.join('\n'), 'utf-8');

console.log(`✅ 離線備課資產包已輸出至：${outDir}`);
console.log(`   - ${path.basename(vocabCsvPath)} (${sortedVocab.length} 詞)`);
console.log(`   - ${path.basename(ankiPath)} (${ankiRows.length} 張卡片)`);
console.log(`   - ${path.basename(jsonPath)}`);
console.log(`   - ${path.basename(mdPath)}`);
