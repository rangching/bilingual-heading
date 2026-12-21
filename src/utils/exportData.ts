import type { AppProgressState, Book, VocabItem } from '../types/curriculum';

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

function escapeCsvCell(value: string): string {
  const cleaned = value.replace(/\r?\n/g, ' ');
  if (cleaned.includes(',') || cleaned.includes('"')) {
    return `"${cleaned.replace(/"/g, '""')}"`;
  }
  return cleaned;
}

export function exportFullCurriculumJson(books: Book[]): void {
  const payload = {
    meta: {
      title: 'R.O.C. Naval Academy x DLIELC ALC Book 1–12 Curriculum',
      edition: 'ALC 2nd Edition Aligned (Level I & II)',
      exportedAt: new Date().toISOString(),
      totalBooks: books.length,
      totalLessons: books.reduce((sum, b) => sum + b.lessons.length, 0),
      totalVocab: books.reduce((sum, b) => sum + b.vocabulary.length, 0),
      totalQuizzes: books.reduce((sum, b) => sum + b.quizzes.length, 0),
    },
    books,
  };
  downloadFile(
    'rocna-dlielc-alc-books-1-12.json',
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
    `rocna-alc-vocab-${label}.csv`,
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
      'ROCNA',
      'DLIELC',
      `ALC_Book${String(item.bookId).padStart(2, '0')}`,
      `Lesson${item.lessonNumber}`,
      item.isNavySpecial ? 'NavySpecial' : 'JointMilitary',
    ].join(' ');
    return [front, back, pron, example, tags].map(sanitizeTsv).join('\t');
  });

  const tsvContent = `#separator:tab\n#html:false\n#tags column:5\n${rows.join('\n')}`;
  downloadFile(
    `rocna-alc-anki-${label}.txt`,
    tsvContent,
    'text/tab-separated-values;charset=utf-8'
  );
}

export function exportProgressJson(progress: AppProgressState): void {
  downloadFile(
    `rocna-alc-progress-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(progress, null, 2),
    'application/json;charset=utf-8'
  );
}
