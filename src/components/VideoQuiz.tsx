import { useState } from 'react';
import { CheckCircle2, RotateCcw } from 'lucide-react';
import type { VideoQuizQuestion } from '../types/curriculum';
import { shuffleOptions } from '../utils/quizOptions';

interface VideoQuizProps {
  quizzes: VideoQuizQuestion[];
  /** 標題旁的說明：答錯的題目會怎麼處理 */
  noteZh?: string;
  immersionMode: boolean;
  onSubmit: (wrongIds: string[], correctIds: string[]) => void;
}

export function VideoQuiz({ quizzes: source, noteZh, immersionMode, onSubmit }: VideoQuizProps) {
  // 同一次作答選項順序固定，按「再做一次」才重排
  const [quizzes, setQuizzes] = useState(() => source.map(shuffleOptions));
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const isRight = (q: VideoQuizQuestion) => answers[q.id] === q.correctIndex;
  const correctCount = quizzes.filter(isRight).length;

  const handleSubmit = () => {
    setSubmitted(true);
    onSubmit(
      quizzes.filter((q) => !isRight(q)).map((q) => q.id),
      quizzes.filter(isRight).map((q) => q.id)
    );
  };

  return (
    <section aria-labelledby="video-quiz-title" className="space-y-4">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="video-quiz-title" className="text-lg font-extrabold text-[var(--text-primary)]">
          看完小測驗
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">
          {noteZh ?? `答錯的題目會加入錯題本；這 ${quizzes.length} 題不列入 ECL 預估分數。`}
        </p>
      </div>

      {quizzes.map((q, idx) => (
        <fieldset key={q.id} className="surface-card rounded-xl p-4 sm:p-5">
          <legend className="sr-only">第 {idx + 1} 題</legend>
          <p className="text-sm font-bold leading-relaxed text-[var(--text-primary)] sm:text-base">
            <span className="mr-2 font-mono text-[var(--accent-gold)]">{idx + 1}.</span>
            <span lang="en">{q.stemEn}</span>
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {q.options.map((opt, optIdx) => {
              const picked = answers[q.id] === optIdx;
              let style = picked
                ? 'bg-[#0a1e3d] text-gold-300 font-bold'
                : 'surface-elevated hover:border-gold-500';
              if (submitted) {
                if (optIdx === q.correctIndex) style = 'badge-success font-bold';
                else if (picked) style = 'badge-danger font-bold';
                else style = 'surface-elevated';
              }
              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={submitted}
                  aria-pressed={picked}
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                  className={`min-h-11 rounded-lg px-3.5 py-2.5 text-left text-sm transition ${
                    submitted ? '' : 'cursor-pointer'
                  } ${style}`}
                >
                  <span className="mr-2 font-mono font-bold">{String.fromCharCode(65 + optIdx)}.</span>
                  <span lang="en">{opt}</span>
                </button>
              );
            })}
          </div>
          {submitted && (
            <div className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
              <p className={`font-bold ${isRight(q) ? 'text-[var(--success-text)]' : 'text-[var(--danger-text)]'}`}>
                {isRight(q) ? '答對了' : `答錯了，正確答案是 ${String.fromCharCode(65 + q.correctIndex)}`}
              </p>
              {q.explanationEn && <p lang="en" className="mt-1">{q.explanationEn}</p>}
              {!immersionMode && <p className="mt-1">{q.explanationZh}</p>}
            </div>
          )}
        </fieldset>
      ))}

      {submitted ? (
        <div role="status" className="surface-elevated flex flex-wrap items-center justify-between gap-3 rounded-xl p-4">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
            答對 {correctCount}／{quizzes.length} 題
          </p>
          <button
            type="button"
            onClick={() => {
              setQuizzes(source.map(shuffleOptions));
              setAnswers({});
              setSubmitted(false);
            }}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-3.5 text-sm font-bold text-[var(--accent-navy)] hover:underline cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            再做一次
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={answeredCount < quizzes.length}
          className="min-h-11 rounded-lg bg-[#0a1e3d] px-5 text-sm font-bold text-gold-300 hover:bg-[#143566] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
        >
          {answeredCount < quizzes.length ? `已作答 ${answeredCount}／${quizzes.length} 題` : '送出答案'}
        </button>
      )}
    </section>
  );
}
