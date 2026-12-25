import type {
  ExamSubmissionRecord,
  RecordSource,
  StudentProfileRecord,
  WeakQuestionStat,
} from '../types/analytics';
import type { AppProgressState, VocabItem } from '../types/curriculum';
import { TOTAL_LESSONS } from '../data/bookIndex';
import { SITE_NAME, SITE_NAME_EN, SITE_SLUG } from '../data/site';
import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  ALL_ENRICHMENTS,
  CURRICULUM_STATS,
  getAdvancedUpgrade,
} from '../data/books';

const SOURCE_LABELS = { cloud: '雲端', local: '本機', demo: '示範（虛構）' } as const;

/** 含示範學員時，檔名加上 DEMO，避免流出後被當成真實資料。 */
function demoTag(rows: Array<{ source?: RecordSource }>): string {
  return rows.some((r) => r.source === 'demo') ? 'DEMO-' : '';
}

function downloadFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * 姓名、班隊等欄位由使用者自行輸入，開頭是 = + - @ 時 Excel 會當成公式執行，
 * 所以前面補一個單引號變成純文字；純數字不處理。
 */
function escapeCsvCell(value: string): string {
  let cleaned = value.replace(/[\r\n\t]+/g, ' ');
  if (/^\s*[=+\-@＝＋－＠]/.test(cleaned) && !/^[+-]?\d+(\.\d+)?$/.test(cleaned)) cleaned = `'${cleaned}`;
  if (cleaned.includes(',') || cleaned.includes('"')) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

/** 全 30 冊課程 JSON；結構與 scripts/export-offline-pack.ts 的教材 JSON 一致。 */
export function exportFullCurriculumJson(): void {
  const payload = {
    meta: {
      title: `${SITE_NAME} ${SITE_NAME_EN}: ALC Books 1–30 Curriculum (unofficial self-study)`,
      edition: 'ALC 2nd Edition Aligned (Level I–V)',
      exportedAt: new Date().toISOString(),
      stats: CURRICULUM_STATS,
    },
    basicBooks: ALL_BOOKS,
    advancedBooks: ALL_ADVANCED_BOOKS.map((book) => ({
      ...book,
      upgrade: getAdvancedUpgrade(book.id) ?? null,
    })),
    enrichments: ALL_ENRICHMENTS,
  };
  downloadFile(
    `${SITE_SLUG}-alc-books-1-30.json`,
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8'
  );
}

export function exportVocabCsv(vocab: VocabItem[], label = 'all'): void {
  const header = [
    'ID',
    'Book',
    'Lesson',
    'Word',
    'POS',
    'IPA',
    'Meaning (zh-TW)',
    'Definition (EN)',
    'Category',
    'Navy Special',
    'Collocations',
    'Example (EN)',
    'Example (zh-TW)',
  ];
  const rows = vocab.map((item) =>
    [
      item.id,
      `Book ${item.bookId}`,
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

  // Add UTF-8 BOM for clean Microsoft Excel display of Traditional Chinese
  const csvContent = `\uFEFF${[header.join(','), ...rows].join('\r\n')}`;
  downloadFile(
    `${SITE_SLUG}-vocab-${label}.csv`,
    csvContent,
    'text/csv;charset=utf-8'
  );
}

export function exportAnkiTsv(vocab: VocabItem[], label = 'all'): void {
  const sanitizeTsv = (s: string) => s.replace(/\t|\r?\n/g, ' ').trim();
  const rows = vocab.map((item) => {
    const front = `${item.word} (${item.pos})`;
    const back = `${item.meaningZh} — ${item.definitionEn}`;
    const pron = `${item.ipa} | Collocations: ${item.collocations.join(', ')}`;
    const example = `${item.exampleEn} (${item.exampleZh})`;
    const tags = [
      'BilingualHeading',
      `ALC_Book${String(item.bookId).padStart(2, '0')}`,
      `Lesson${item.lessonNumber}`,
      item.isNavySpecial ? 'NavySpecial' : 'JointMilitary',
    ].join(' ');
    return [front, back, pron, example, tags].map(sanitizeTsv).join('\t');
  });

  const tsvContent = `#separator:tab\n#html:false\n#tags column:5\n${rows.join('\n')}`;
  downloadFile(
    `${SITE_SLUG}-anki-${label}.txt`,
    tsvContent,
    'text/tab-separated-values;charset=utf-8'
  );
}

export function exportProgressJson(progress: AppProgressState): void {
  downloadFile(
    `${SITE_SLUG}-progress-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(progress, null, 2),
    'application/json;charset=utf-8'
  );
}

export function exportSchoolRosterCsv(
  profiles: StudentProfileRecord[],
  threshold: number,
  cohortLabel = 'all'
): void {
  const trackLabel = (t: StudentProfileRecord['assignedTrack']) =>
    t === 'advanced' ? '精進班' : t === 'reserve' ? '儲備班' : t === 'basic' ? '初級班' : '未分級';
  const header = [
    '資料來源',
    '班隊',
    '學號',
    '姓名',
    '分級班別',
    '前測分數',
    `已修課數(滿${TOTAL_LESSONS})`,
    '修課完成率(%)',
    '實作操練完成數',
    '影片完成數',
    '精通單字數',
    '複習中單字數',
    '測驗次數',
    '最新ECL預估分',
    '最高ECL預估分',
    '是否達標',
    '文法正確率(%)',
    '時態正確率(%)',
    '字彙正確率(%)',
    '語境正確率(%)',
    '最後活躍時間',
  ];
  const pct = (c: number, t: number) => (t > 0 ? Math.round((c / t) * 100) : '');
  const rows = profiles.map((p) =>
    [
      SOURCE_LABELS[p.source ?? 'cloud'],
      p.classCohort,
      p.studentId,
      p.displayName,
      trackLabel(p.assignedTrack),
      p.placementScore ?? '',
      p.completedLessonsCount,
      Math.round((p.completedLessonsCount / TOTAL_LESSONS) * 100),
      p.practiceCompletedCount,
      p.completedVideos.length,
      p.masteredVocabCount,
      p.learningVocabCount,
      p.totalExams,
      p.latestEclEstimate ?? '',
      p.bestEclEstimate ?? '',
      p.latestEclEstimate === null
        ? '未測驗'
        : p.latestEclEstimate >= threshold
        ? '達標'
        : '預警',
      pct(p.skillStats.grammar.correct, p.skillStats.grammar.total),
      pct(p.skillStats.tense.correct, p.skillStats.tense.total),
      pct(p.skillStats.vocabulary.correct, p.skillStats.vocabulary.total),
      pct(p.skillStats.context.correct, p.skillStats.context.total),
      p.lastActiveAt.slice(0, 19).replace('T', ' '),
    ]
      .map((cell) => escapeCsvCell(String(cell)))
      .join(',')
  );

  const csvContent = `\uFEFF${[header.join(','), ...rows].join('\r\n')}`;
  downloadFile(
    `${demoTag(profiles)}${SITE_SLUG}-roster-${cohortLabel}-${new Date().toISOString().slice(0, 10)}.csv`,
    csvContent,
    'text/csv;charset=utf-8'
  );
}

export function exportExamSubmissionsCsv(
  submissions: ExamSubmissionRecord[],
  cohortLabel = 'all'
): void {
  const header = [
    '資料來源',
    '提交時間',
    '班隊',
    '學號',
    '姓名',
    '測驗模式',
    '答對題數',
    '總題數',
    'ECL預估分',
    '耗時(秒)',
    '文法(對/總)',
    '時態(對/總)',
    '字彙(對/總)',
    '語境(對/總)',
    '答錯題號',
  ];
  const rows = submissions.map((s) =>
    [
      SOURCE_LABELS[s.source ?? 'cloud'],
      s.submittedAt.slice(0, 19).replace('T', ' '),
      s.classCohort,
      s.studentId,
      s.displayName,
      s.mode,
      s.correctCount,
      s.totalQuestions,
      s.eclEstimate,
      s.durationSec,
      `${s.skillBreakdown.grammar.correct}/${s.skillBreakdown.grammar.total}`,
      `${s.skillBreakdown.tense.correct}/${s.skillBreakdown.tense.total}`,
      `${s.skillBreakdown.vocabulary.correct}/${s.skillBreakdown.vocabulary.total}`,
      `${s.skillBreakdown.context.correct}/${s.skillBreakdown.context.total}`,
      s.wrongQuestionIds.join('; '),
    ]
      .map((cell) => escapeCsvCell(String(cell)))
      .join(',')
  );

  const csvContent = `\uFEFF${[header.join(','), ...rows].join('\r\n')}`;
  downloadFile(
    `${demoTag(submissions)}${SITE_SLUG}-exam-records-${cohortLabel}-${new Date().toISOString().slice(0, 10)}.csv`,
    csvContent,
    'text/csv;charset=utf-8'
  );
}

export function exportWeakQuestionsCsv(weakRows: WeakQuestionStat[], includesDemo: boolean): void {
  const source = includesDemo ? '含示範（虛構）學員' : '雲端';
  const header = ['資料來源', '題號', '冊別', '題型', '錯誤次數', '受影響人數', '題幹', '正確答案', '解析'];
  const rows = weakRows.map((w) =>
    [
      source,
      w.questionId,
      `Book ${w.bookId}`,
      w.skill,
      w.wrongCount,
      w.affectedStudents,
      w.stemEn,
      w.correctOptionText,
      w.explanationZh,
    ]
      .map((cell) => escapeCsvCell(String(cell)))
      .join(',')
  );

  const csvContent = `\uFEFF${[header.join(','), ...rows].join('\r\n')}`;
  downloadFile(
    `${includesDemo ? 'DEMO-' : ''}${SITE_SLUG}-weak-questions-${new Date().toISOString().slice(0, 10)}.csv`,
    csvContent,
    'text/csv;charset=utf-8'
  );
}
