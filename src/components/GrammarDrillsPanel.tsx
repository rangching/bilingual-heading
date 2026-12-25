import { useState } from 'react';
import { CheckCircle2, HelpCircle, PenLine, XCircle } from 'lucide-react';
import type { GrammarDrillItem } from '../types/curriculum';
import { checkUserAnswer } from '../utils/grader';

interface GrammarDrillsPanelProps {
  drills: GrammarDrillItem[];
  immersionMode: boolean;
  completedIds: string[];
  onCompleteDrill: (id: string) => void;
}

const DRILL_TYPE_META: Record<GrammarDrillItem['drillType'], { label: string; cls: string }> = {
  'fill-blank': { label: '克漏字填空', cls: 'badge-teal' },
  transform: { label: '句子改寫', cls: 'badge-gold' },
  'error-correction': { label: '錯句訂正', cls: 'badge-danger' },
};

export function GrammarDrillsPanel({
  drills,
  immersionMode,
  completedIds,
  onCompleteDrill,
}: GrammarDrillsPanelProps) {
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  const handleCheck = (item: GrammarDrillItem) => {
    const val = inputs[item.id] ?? '';
    if (!val.trim()) return;
    const isCorrect = checkUserAnswer(val, item.acceptedAnswers);
    setResults((prev) => ({ ...prev, [item.id]: isCorrect }));
    if (isCorrect) {
      onCompleteDrill(item.id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="surface-elevated rounded-xl p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-bold text-[var(--text-primary)]">
          <PenLine className="h-4 w-4 text-[var(--accent-gold)]" />
          <span>智慧寬鬆批改：自動忽略大小寫、標點與多餘空格，並支援縮寫等價判定（如 don&apos;t = do not）</span>
        </div>
        <span className="font-mono text-[var(--text-muted)]">
          本冊已完成 {drills.filter((d) => completedIds.includes(d.id)).length} / {drills.length}
        </span>
      </div>

      {drills.map((item, idx) => {
        const meta = DRILL_TYPE_META[item.drillType];
        const status = results[item.id];
        const isDone = completedIds.includes(item.id);
        return (
          <article key={item.id} className="surface-card rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                  D{idx + 1}
                </span>
                <span className={`${meta.cls} rounded px-2 py-0.5 text-[11px] font-bold`}>
                  {meta.label}
                </span>
                {isDone && (
                  <span className="badge-success inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] font-bold">
                    <CheckCircle2 className="h-3 w-3" />
                    通過
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setShowHints((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                }
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer"
              >
                <HelpCircle className="h-3.5 w-3.5" />
                <span>{showHints[item.id] ? '隱藏提示' : '顯示提示'}</span>
              </button>
            </div>

            {!immersionMode && (
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                作答說明：{item.promptZh}
              </p>
            )}

            <p lang="en" className="rounded-lg bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-sm font-semibold text-[var(--text-primary)]">
              {item.sentenceEn}
            </p>

            {showHints[item.id] && (
              <p className="badge-gold rounded-lg px-3 py-1.5 text-xs">
                提示：<span lang="en">{item.hintEn}</span>
              </p>
            )}

            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                autoCapitalize="none"
                autoCorrect="off"
                autoComplete="off"
                spellCheck={false}
                enterKeyHint="done"
                lang="en"
                value={inputs[item.id] ?? ''}
                onChange={(e) => setInputs((prev) => ({ ...prev, [item.id]: e.target.value }))}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleCheck(item);
                }}
                placeholder="輸入英文答案（按 Enter 批改）..."
                aria-label={`操練題 ${idx + 1} 作答輸入框`}
                className="flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus:border-gold-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => handleCheck(item)}
                className="shrink-0 rounded-xl bg-[#0a1e3d] px-5 py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                檢查答案
              </button>
            </div>

            {status !== undefined && (
              <div
                className={`rounded-lg p-3 text-xs leading-relaxed ${
                  status ? 'badge-success' : 'badge-danger'
                }`}
              >
                <div className="flex items-center gap-1.5 font-bold">
                  {status ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" />
                      <span>答對了！</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" />
                      <span>再試試看！參考答案：<span lang="en">{item.acceptedAnswers[0]}</span></span>
                    </>
                  )}
                </div>
                {!immersionMode && <p className="mt-1">{item.explanationZh}</p>}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
