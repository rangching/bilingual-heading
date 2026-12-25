import { useState } from 'react';
import { ArrowRight, GitCompare, Volume2 } from 'lucide-react';
import { TENSE_CONTRASTS, TENSE_MATRIX } from '../data/tenseMatrix';
import type { SpeechRate, TenseMatrixEntry } from '../types/curriculum';
import { speakText } from '../utils/speech';

interface TenseMatrixViewProps {
  immersionMode: boolean;
  speechRate: SpeechRate;
  onJumpToBook: (bookId: number) => void;
}

const CATEGORIES: Array<'ALL' | TenseMatrixEntry['category']> = [
  'ALL',
  'Present',
  'Past',
  'Future',
  'Modals & Patterns',
  'Clauses & Perfect',
];

export function TenseMatrixView({
  immersionMode,
  speechRate,
  onJumpToBook,
}: TenseMatrixViewProps) {
  const [levelFilter, setLevelFilter] = useState<'all' | 1 | 2>('all');
  const [catFilter, setCatFilter] = useState<'ALL' | TenseMatrixEntry['category']>('ALL');

  const filtered = TENSE_MATRIX.filter((entry) => {
    if (levelFilter !== 'all' && entry.level !== levelFilter) return false;
    if (catFilter !== 'ALL' && entry.category !== catFilter) return false;
    return true;
  });

  return (
    <div className="space-y-8">
      {/* Header & Filters */}
      <section className="surface-card rounded-2xl p-5 shadow-sm sm:p-6 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
              Book 1–12 跨冊時態演進矩陣
            </h1>
            {!immersionMode && (
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                從基礎現在式 Be 動詞一路貫通至過去完成式與條件句，點擊各列「前往課程」可直接跳轉精讀。
              </p>
            )}
          </div>
          <div className="flex items-center gap-1.5 rounded-xl bg-[var(--bg-elevated)] p-1">
            {[
              { id: 'all' as const, label: '全部 12 冊' },
              { id: 1 as const, label: 'Level I (1–6)' },
              { id: 2 as const, label: 'Level II (7–12)' },
            ].map((item) => (
              <button
                key={String(item.id)}
                type="button"
                onClick={() => setLevelFilter(item.id)}
                className={`rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
                  levelFilter === item.id
                    ? 'bg-[#0a1e3d] text-gold-300'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCatFilter(cat)}
              className={`rounded-full border px-3 min-h-9 py-1 text-xs font-semibold transition cursor-pointer ${
                catFilter === cat
                  ? 'border-gold-500 bg-[var(--gold-badge-bg)] text-[var(--gold-badge-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
              }`}
            >
              {cat === 'ALL' ? '全部類別' : cat}
            </button>
          ))}
        </div>
      </section>

      {/* Semantic Responsive Table (Modern Web Guidance) */}
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="tense-matrix-caption"
        className="table-wrapper scroller"
      >
        <table className="alc-table">
          <caption id="tense-matrix-caption">
            DLIELC ALC Book 1–12 核心時態與句型公式總表（共 {filtered.length} 項）
          </caption>
          <thead>
            <tr>
              <th scope="col">冊別</th>
              <th scope="col">時態 / 核心結構</th>
              <th scope="col">公式（Formula）</th>
              <th scope="col">訊號詞（Signals）</th>
              <th scope="col">軍事／海軍例句</th>
              <th scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((entry) => (
              <tr key={entry.id}>
                <th scope="row">
                  <span className="inline-block rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                    B{String(entry.bookId).padStart(2, '0')}
                  </span>
                  <div className="mt-1 text-[11px] font-medium text-[var(--text-muted)]">
                    Level {entry.level}
                  </div>
                </th>
                <td data-label="時態 / 核心結構">
                  <p lang="en" className="font-bold text-[var(--text-primary)]">{entry.tenseNameEn}</p>
                  {!immersionMode && (
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {entry.tenseNameZh}
                    </p>
                  )}
                </td>
                <td data-label="公式">
                  <code lang="en" className="block rounded bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[11px] text-[var(--accent-navy)]">
                    {entry.formula}
                  </code>
                </td>
                <td data-label="訊號詞">
                  <div lang="en" className="flex flex-wrap gap-1">
                    {entry.signalWords.map((sw) => (
                      <span
                        key={sw}
                        className="badge-teal rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold"
                      >
                        {sw}
                      </span>
                    ))}
                  </div>
                </td>
                <td data-label="軍事／海軍例句">
                  <div className="flex items-start gap-2">
                    <div className="min-w-0">
                      <p lang="en" className="text-xs font-semibold text-[var(--text-primary)]">
                        {entry.militaryExampleEn}
                      </p>
                      {!immersionMode && (
                        <>
                          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                            {entry.militaryExampleZh}
                          </p>
                          <p className="mt-1 text-[11px] text-[var(--accent-gold)]">
                            ECL 提示：{entry.eclTipZh}
                          </p>
                        </>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(entry.militaryExampleEn, speechRate)}
                      aria-label={`朗讀例句：${entry.militaryExampleEn}`}
                      className="shrink-0 rounded-md inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
                <td data-label="操作">
                  <button
                    type="button"
                    onClick={() => onJumpToBook(entry.bookId)}
                    className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-gold-500/50 px-2.5 min-h-9 py-1.5 text-xs font-bold text-[var(--accent-gold)] hover:bg-[var(--gold-badge-bg)] cursor-pointer"
                  >
                    <span>前往課程</span>
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* High-Frequency Confused Tense Contrasts */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <GitCompare className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
            ECL / ALCPT 高頻易混淆時態對照（6 組必考陷阱）
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {TENSE_CONTRASTS.map((pair) => (
            <article key={pair.id} className="surface-card rounded-2xl p-5 shadow-sm space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 lang="en" className="text-base font-extrabold text-[var(--text-primary)]">
                    {pair.titleEn}
                  </h3>
                  {!immersionMode && (
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      {pair.titleZh}
                    </p>
                  )}
                </div>
                <span className="badge-gold rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                  {pair.bookRefs}
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    label: pair.leftLabel,
                    rule: pair.leftRuleZh,
                    ex: pair.leftExampleEn,
                    sig: pair.leftSignals,
                    tone: 'border-sky-500/40',
                  },
                  {
                    label: pair.rightLabel,
                    rule: pair.rightRuleZh,
                    ex: pair.rightExampleEn,
                    sig: pair.rightSignals,
                    tone: 'border-amber-500/40',
                  },
                ].map((side) => (
                  <div
                    key={side.label}
                    className={`surface-elevated rounded-xl border-t-2 p-3 space-y-1.5 ${side.tone}`}
                  >
                    <p className="font-mono text-xs font-bold text-[var(--accent-navy)]">
                      {side.label}
                    </p>
                    {!immersionMode && (
                      <p className="text-[11px] leading-relaxed text-[var(--text-secondary)]">
                        {side.rule}
                      </p>
                    )}
                    <div className="flex items-start justify-between gap-1.5 pt-1">
                      <p lang="en" className="text-xs font-semibold text-[var(--text-primary)]">{side.ex}</p>
                      <button
                        type="button"
                        onClick={() => speakText(side.ex, speechRate)}
                        aria-label={`朗讀 ${side.ex}`}
                        className="shrink-0 rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-surface)] cursor-pointer"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--text-muted)]">
                      訊號：<span lang="en">{side.sig}</span>
                    </p>
                  </div>
                ))}
              </div>

              {!immersionMode && (
                <p className="badge-danger rounded-lg px-3 py-2 text-xs leading-relaxed">
                  <strong>陷阱提醒：</strong>
                  {pair.trapZh}
                </p>
              )}
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
