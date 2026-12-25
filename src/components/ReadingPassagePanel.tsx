import { useState, type ReactNode } from 'react';
import {
  BookOpenText,
  CheckCircle2,
  Languages,
  Play,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { GlossaryTerm, ReadingPassage, SpeechRate } from '../types/curriculum';
import { speakText, stopSpeaking } from '../utils/speech';

interface ReadingPassagePanelProps {
  reading: ReadingPassage;
  immersionMode: boolean;
  speechRate: SpeechRate;
  isCompleted: boolean;
  onCompleteReading: (readingId: string) => void;
}

const QUESTION_TYPE_LABELS: Record<string, string> = {
  'main-idea': '主旨 Main Idea',
  detail: '細節 Detail',
  inference: '推論 Inference',
  'vocab-in-context': '字義 Vocab',
};

function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function ReadingPassagePanel({
  reading,
  immersionMode,
  speechRate,
  isCompleted,
  onCompleteReading,
}: ReadingPassagePanelProps) {
  const [showParagraphZh, setShowParagraphZh] = useState(false);
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isReadingAloud, setIsReadingAloud] = useState(false);

  const wordCount = reading.paragraphs
    .map((p) => p.en)
    .join(' ')
    .trim()
    .split(/\s+/).length;

  const handleTogglePlayAll = () => {
    if (isReadingAloud) {
      stopSpeaking();
      setIsReadingAloud(false);
      return;
    }
    speakText(
      reading.paragraphs.map((p) => ({ text: p.en, gapMs: 500 })),
      speechRate,
      () => setIsReadingAloud(false)
    );
    setIsReadingAloud(true);
  };

  const renderHighlightedText = (text: string): ReactNode => {
    if (!reading.glossaryTerms.length) return text;
    const sorted = [...reading.glossaryTerms].sort((a, b) => b.term.length - a.term.length);
    const pattern = new RegExp(`\\b(${sorted.map((g) => escapeRegex(g.term)).join('|')})\\b`, 'gi');
    const parts = text.split(pattern);

    return parts.map((part, idx) => {
      const matched = sorted.find((g) => g.term.toLowerCase() === part.toLowerCase());
      if (!matched) return <span key={idx}>{part}</span>;
      const isSelected = selectedTerm?.term.toLowerCase() === matched.term.toLowerCase();
      return (
        <button
          key={idx}
          type="button"
          onClick={() => setSelectedTerm(matched)}
          className={`mx-0.5 inline rounded px-1 font-semibold underline decoration-dotted decoration-gold-500 underline-offset-4 transition cursor-pointer ${
            isSelected
              ? 'bg-gold-400 text-navy-950'
              : 'bg-[var(--gold-badge-bg)] text-[var(--gold-badge-text)] hover:bg-gold-400/35'
          }`}
          title={`點擊查看「${matched.term}」釋義`}
        >
          {part}
        </button>
      );
    });
  };

  const handleAnswer = (qId: string, optIdx: number) => {
    const next = { ...answers, [qId]: optIdx };
    setAnswers(next);
    if (Object.keys(next).length >= reading.questions.length) {
      onCompleteReading(reading.id);
    }
  };

  const answeredCount = Object.keys(answers).length;
  const correctCount = reading.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5">
      <article className="surface-card rounded-2xl p-5 shadow-sm sm:p-6 space-y-4">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="badge-gold inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold">
                <BookOpenText className="h-3.5 w-3.5" />
                {reading.genre}
              </span>
              <span className="font-mono text-xs text-[var(--text-muted)]">
                約 {wordCount} 字
              </span>
              {isCompleted && (
                <span className="badge-success inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold">
                  <CheckCircle2 className="h-3 w-3" />
                  已完成閱讀
                </span>
              )}
            </div>
            <h2 lang="en" className="text-xl font-extrabold text-[var(--text-primary)]">
              {reading.titleEn}
            </h2>
            {!immersionMode && (
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                {reading.titleZh} · 點擊金色高亮生字可即時查詞與發音
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!immersionMode && (
              <button
                type="button"
                onClick={() => setShowParagraphZh((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-bold hover:border-gold-500 cursor-pointer"
              >
                <Languages className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                <span>{showParagraphZh ? '隱藏逐段中譯' : '顯示逐段中譯'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleTogglePlayAll}
              className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 min-h-9 py-2 text-xs font-bold transition cursor-pointer ${
                isReadingAloud
                  ? 'bg-rose-600 text-white hover:bg-rose-700'
                  : 'bg-[#0a1e3d] text-gold-300 hover:bg-[#143566]'
              }`}
            >
              {isReadingAloud ? (
                <>
                  <Square className="h-3.5 w-3.5 fill-current" />
                  <span>停止朗讀</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>朗讀課文</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Highlighted Term Popover Card */}
        {selectedTerm && (
          <div className="rounded-xl border-2 border-gold-500/60 bg-[#0a1e3d] p-4 text-slate-100 shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span lang="en" className="text-lg font-extrabold text-gold-300">
                    {selectedTerm.term}
                  </span>
                  <span className="font-mono text-xs text-slate-300">{selectedTerm.ipa}</span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[11px] text-gold-200">
                    {selectedTerm.pos}
                  </span>
                </div>
                <p className="text-sm font-bold text-white">{selectedTerm.meaningZh}</p>
                <p className="text-xs text-slate-300">{selectedTerm.noteZh}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakText(selectedTerm.term, speechRate)}
                  aria-label={`朗讀 ${selectedTerm.term}`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gold-400 text-navy-950 hover:bg-gold-300 cursor-pointer"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedTerm(null)}
                  aria-label="關閉查詞卡"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Paragraphs */}
        <div className="space-y-4">
          {reading.paragraphs.map((p, idx) => (
            <div key={idx} className="space-y-1.5">
              <p lang="en" className="text-sm leading-8 text-[var(--text-primary)] sm:text-base">
                {renderHighlightedText(p.en)}
              </p>
              {!immersionMode && showParagraphZh && (
                <p className="surface-elevated rounded-lg px-3.5 py-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {p.zh}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Glossary Chips */}
        <div className="border-t border-[var(--border-subtle)] pt-3">
          <p className="mb-2 text-[11px] font-bold text-[var(--text-muted)]">
            本篇重點生字快速索引（點擊查詞）：
          </p>
          <div className="flex flex-wrap gap-1.5">
            {reading.glossaryTerms.map((g) => (
              <button
                key={g.term}
                type="button"
                lang="en"
                onClick={() => setSelectedTerm(g)}
                className="badge-gold rounded-full px-2.5 min-h-9 py-1 text-xs font-semibold hover:opacity-90 cursor-pointer"
              >
                {g.term}
              </button>
            ))}
          </div>
        </div>
      </article>

      {/* Comprehension Questions */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-[var(--text-primary)]">
            隨文閱讀理解測驗（{reading.questions.length} 題）
          </h3>
          <span className="font-mono text-xs text-[var(--text-muted)]">
            已答 {answeredCount}/{reading.questions.length} · 答對 {correctCount}
          </span>
        </div>

        {reading.questions.map((q, idx) => {
          const picked = answers[q.id];
          const answered = picked !== undefined;
          const ok = picked === q.correctIndex;
          return (
            <div key={q.id} className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
              <div className="space-y-1">
                <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold">
                  Q{idx + 1} · {QUESTION_TYPE_LABELS[q.type] ?? q.type}
                </span>
                <p lang="en" className="text-sm font-bold text-[var(--text-primary)]">{q.stemEn}</p>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, optIdx) => {
                  let style = 'surface-elevated hover:border-gold-500';
                  if (answered) {
                    if (optIdx === q.correctIndex) style = 'badge-success font-bold ring-1 ring-emerald-500/50';
                    else if (optIdx === picked) style = 'badge-danger font-bold ring-1 ring-rose-500/50';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handleAnswer(q.id, optIdx)}
                      className={`rounded-lg px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer ${style}`}
                    >
                      <span className="mr-2 font-mono font-bold">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span lang="en">{opt}</span>
                    </button>
                  );
                })}
              </div>
              {answered && (
                <div className={`rounded-lg p-3 text-xs ${ok ? 'badge-success' : 'badge-danger'}`}>
                  <strong>{ok ? '答對！' : `正解：${String.fromCharCode(65 + q.correctIndex)}。`}</strong>{' '}
                  {q.explanationZh}
                </div>
              )}
            </div>
          );
        })}
      </section>
    </div>
  );
}
