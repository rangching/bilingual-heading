import { useState } from 'react';
import { Anchor, BookMarked, Search, Shield, Volume2 } from 'lucide-react';
import {
  MILITARY_ACRONYMS,
  NAVAL_COMMAND_PHRASES,
  NAVY_RANKS,
} from '../data/navyReference';
import type { SpeechRate } from '../types/curriculum';
import { speakText } from '../utils/speech';

interface NavyReferenceViewProps {
  immersionMode: boolean;
  speechRate: SpeechRate;
}

export function NavyReferenceView({
  immersionMode,
  speechRate,
}: NavyReferenceViewProps) {
  const [rankGroup, setRankGroup] = useState<'all' | 'officer' | 'enlisted'>('all');
  const [acronymQuery, setAcronymQuery] = useState('');

  const filteredRanks = NAVY_RANKS.filter(
    (r) => rankGroup === 'all' || r.group === rankGroup
  );

  const normalized = acronymQuery.trim().toLowerCase();
  const filteredAcronyms = MILITARY_ACRONYMS.filter(
    (a) =>
      !normalized ||
      a.abbr.toLowerCase().includes(normalized) ||
      a.fullEn.toLowerCase().includes(normalized) ||
      a.meaningZh.toLowerCase().includes(normalized) ||
      a.domain.toLowerCase().includes(normalized)
  );

  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="rounded-2xl border border-gold-500/45 bg-gradient-to-r from-[#061327] via-[#0a1e3d] to-[#173a6e] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-400/20 ring-1 ring-gold-400/60">
            <Anchor className="h-6 w-6 text-gold-300" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold sm:text-2xl">
              海軍口令與禮儀
            </h1>
            {!immersionMode && (
              <p className="text-xs text-slate-200 sm:text-sm">
                國軍／美軍海軍軍階完整對照（O-1~O-10 & E-1~E-9）、24 組高頻軍語縮寫與 12 句艦艇禮儀口令。
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Navy Ranks Responsive Table */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              國軍／美軍海軍軍階對照表（19 階完整版）
            </h2>
          </div>
          <div className="flex rounded-xl bg-[var(--bg-elevated)] p-1">
            {[
              { id: 'all' as const, label: '全部 (19)' },
              { id: 'officer' as const, label: '軍官 O-1~O-10' },
              { id: 'enlisted' as const, label: '士官兵 E-1~E-9' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setRankGroup(tab.id)}
                className={`rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
                  rankGroup === tab.id
                    ? 'bg-[#0a1e3d] text-gold-300'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div
          tabIndex={0}
          role="region"
          aria-labelledby="navy-ranks-caption"
          className="table-wrapper scroller"
        >
          <table className="alc-table">
            <caption id="navy-ranks-caption">
              美軍薪級（Pay Grade）與中華民國海軍軍階對照（特別留意美軍海軍 LT=O-3 上尉、CAPT=O-6 上校）
            </caption>
            <thead>
              <tr>
                <th scope="col">薪級 / 簡寫</th>
                <th scope="col">中華民國海軍軍階</th>
                <th scope="col">美軍英文軍階</th>
                <th scope="col">正確稱呼（Address As）</th>
                <th scope="col">職務簡介與提示</th>
              </tr>
            </thead>
            <tbody>
              {filteredRanks.map((rank) => (
                <tr key={rank.payGrade}>
                  <th scope="row">
                    <span className="inline-block rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                      {rank.payGrade}
                    </span>
                    <span className="ml-2 font-mono text-xs text-[var(--accent-gold)]">
                      {rank.usAbbrev}
                    </span>
                  </th>
                  <td data-label="國軍海軍軍階" className="font-bold">
                    {rank.rocTitleZh}
                  </td>
                  <td data-label="美軍英文軍階">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p lang="en" className="font-bold text-[var(--accent-navy)]">{rank.usTitleEn}</p>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          {rank.pronunciationHint}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(rank.usTitleEn, speechRate)}
                        aria-label={`朗讀軍階 ${rank.usTitleEn}`}
                        className="shrink-0 rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                  <td lang="en" data-label="正確稱呼" className="text-xs font-medium">
                    {rank.addressAs}
                  </td>
                  <td data-label="職務簡介" className="text-xs text-[var(--text-secondary)]">
                    {rank.roleSummaryZh}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Military Acronyms Dictionary */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BookMarked className="h-5 w-5 text-[var(--accent-navy)]" />
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
              高頻軍語與基地縮寫詞典（{filteredAcronyms.length}）
            </h2>
          </div>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              value={acronymQuery}
              onChange={(e) => setAcronymQuery(e.target.value)}
              placeholder="搜尋縮寫（例如 OOD, ECL, TDY）..."
              aria-label="搜尋軍事縮寫"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] min-h-9 pl-9 pr-3 py-2 text-xs text-[var(--text-primary)]"
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAcronyms.map((ac) => (
            <article key={ac.abbr} className="surface-card rounded-xl p-4 shadow-sm space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-base font-extrabold text-[var(--accent-navy)]">
                  {ac.abbr}
                </span>
                <span className="badge-teal rounded px-2 py-0.5 text-[11px] font-bold">
                  {ac.domain}
                </span>
              </div>
              <p lang="en" className="text-xs font-semibold text-[var(--text-primary)]">{ac.fullEn}</p>
              {!immersionMode && (
                <p className="text-xs text-[var(--text-secondary)]">{ac.meaningZh}</p>
              )}
              <div className="flex items-start justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-[11px] italic text-[var(--text-muted)]">
                <span lang="en">{ac.exampleEn}</span>
                <button
                  type="button"
                  onClick={() => speakText(ac.exampleEn, speechRate)}
                  aria-label={`朗讀 ${ac.abbr} 例句`}
                  className="shrink-0 rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Shipboard Courtesy Phrases */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
          艦艇常用禮儀口令（12 句實戰音檔）
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {NAVAL_COMMAND_PHRASES.map((item) => (
            <article
              key={item.id}
              className="surface-card flex items-start justify-between gap-3 rounded-xl p-4 shadow-sm"
            >
              <div className="space-y-1">
                <p lang="en" className="text-sm font-extrabold text-[var(--text-primary)]">
                  “{item.phraseEn}”
                </p>
                {!immersionMode && (
                  <>
                    <p className="text-xs font-bold text-[var(--accent-gold)]">
                      {item.phraseZh}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">{item.contextZh}</p>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakText(item.phraseEn, speechRate)}
                aria-label={`朗讀口令 ${item.phraseEn}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0a1e3d] text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
