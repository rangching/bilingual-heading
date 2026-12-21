import { useMemo, useState } from 'react';
import {
  Anchor,
  ChevronLeft,
  ChevronRight,
  RotateCw,
  Search,
  Volume2,
} from 'lucide-react';
import { ALL_ADVANCED_BOOKS, ALL_BOOKS, ALL_VOCAB } from '../data/books';
import type {
  AppProgressState,
  SpeechRate,
  SrsStatus,
  VocabCategory,
} from '../types/curriculum';
import { speakText } from '../utils/speech';

interface VocabFlashcardsViewProps {
  progress: AppProgressState;
  immersionMode: boolean;
  speechRate: SpeechRate;
  onRateVocab: (vocabId: string, status: SrsStatus) => void;
}

const ALL_CATEGORIES: VocabCategory[] = [
  'Naval & Maritime',
  'Ranks & Personnel',
  'Operations & Routine',
  'Uniform & Gear',
  'Base Life & Facilities',
  'Classroom & Study',
  'Medical & Fitness',
  'Weather & Travel',
  'Maintenance & Tech',
  'Finance & Admin',
];

export function VocabFlashcardsView({
  progress,
  immersionMode,
  speechRate,
  onRateVocab,
}: VocabFlashcardsViewProps) {
  const [mode, setMode] = useState<'flashcards' | 'list'>('flashcards');
  const [bookFilter, setBookFilter] = useState<'all' | number>('all');
  const [catFilter, setCatFilter] = useState<'all' | 'navy' | VocabCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SrsStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return ALL_VOCAB.filter((item) => {
      if (bookFilter !== 'all' && item.bookId !== bookFilter) return false;
      if (catFilter === 'navy' && !item.isNavySpecial) return false;
      if (catFilter !== 'all' && catFilter !== 'navy' && item.category !== catFilter) return false;
      const itemStatus = progress.vocabProgress[item.id]?.status ?? 'new';
      if (statusFilter !== 'all' && itemStatus !== statusFilter) return false;
      if (
        q &&
        !item.word.toLowerCase().includes(q) &&
        !item.meaningZh.toLowerCase().includes(q) &&
        !item.exampleEn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [bookFilter, catFilter, statusFilter, searchTerm, progress.vocabProgress]);

  const safeIndex = filtered.length ? cardIndex % filtered.length : 0;
  const activeCard = filtered[safeIndex];

  const stats = useMemo(() => {
    let mastered = 0;
    let learning = 0;
    for (const v of ALL_VOCAB) {
      const s = progress.vocabProgress[v.id]?.status;
      if (s === 'mastered') mastered += 1;
      else if (s === 'learning') learning += 1;
    }
    return { mastered, learning, fresh: ALL_VOCAB.length - mastered - learning };
  }, [progress.vocabProgress]);

  const handleRate = (status: SrsStatus) => {
    if (!activeCard) return;
    onRateVocab(activeCard.id, status);
    setIsFlipped(false);
    setCardIndex((prev) => (prev + 1 < filtered.length ? prev + 1 : 0));
  };

  return (
    <div className="space-y-6">
      {/* Header & SRS Summary */}
      <section className="surface-card rounded-2xl p-5 shadow-sm sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
              軍用與海軍高頻單字 SRS 訓練室
            </h1>
            <p className="mt-1 text-xs text-[var(--text-secondary)] sm:text-sm">
              共 {ALL_VOCAB.length} 個 DLIELC ALC 精選核心詞彙 · 已精通{' '}
              <strong className="text-emerald-600 dark:text-emerald-400">{stats.mastered}</strong> · 複習中{' '}
              <strong className="text-[var(--teal-accent)]">{stats.learning}</strong> · 待學習{' '}
              <strong>{stats.fresh}</strong>
            </p>
          </div>
          <div className="flex rounded-xl bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setMode('flashcards')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'flashcards'
                  ? 'bg-[#0a1e3d] text-gold-300'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              翻轉字卡訓練
            </button>
            <button
              type="button"
              onClick={() => setMode('list')}
              className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'list'
                  ? 'bg-[#0a1e3d] text-gold-300'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              軍詞總表 ({filtered.length})
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCardIndex(0);
              }}
              placeholder="搜尋單字或中文..."
              aria-label="搜尋單字"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-xs text-[var(--text-primary)]"
            />
          </div>

          <select
            value={bookFilter}
            onChange={(e) => {
              setBookFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
              setCardIndex(0);
            }}
            aria-label="依冊別篩選"
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <option value="all">全部冊別 (Books 1–24)</option>
            <optgroup label="初級班（Books 1–12）">
              {ALL_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id} ({b.vocabulary.length} 詞)
                </option>
              ))}
            </optgroup>
            <optgroup label="儲備班／精進班（Books 13–24）">
              {ALL_ADVANCED_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id} · {b.track === 'reserve' ? '儲備' : '精進'} ({b.vocabulary.length} 詞)
                </option>
              ))}
            </optgroup>
          </select>

          <select
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value as 'all' | 'navy' | VocabCategory);
              setCardIndex(0);
            }}
            aria-label="依主題分類篩選"
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <option value="all">全部分類</option>
            <option value="navy">⚓ 僅看海軍特化詞彙</option>
            {ALL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value as 'all' | SrsStatus);
              setCardIndex(0);
            }}
            aria-label="依熟練度篩選"
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
          >
            <option value="all">全部熟練度</option>
            <option value="new">新詞（未評分）</option>
            <option value="learning">複習中（需加強）</option>
            <option value="mastered">已精通</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 ? (
        <div className="surface-card rounded-2xl py-16 text-center text-sm text-[var(--text-muted)]">
          目前篩選條件下沒有符合的單字，請調整冊別或分類。
        </div>
      ) : mode === 'flashcards' && activeCard ? (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
            <span className="font-mono">
              CARD {safeIndex + 1} / {filtered.length}
            </span>
            <span>點擊卡片翻面 · 評分自動記錄至 Leitner SRS</span>
          </div>

          <div className="flashcard-scene">
            <div
              role="button"
              tabIndex={0}
              onClick={() => setIsFlipped((prev) => !prev)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsFlipped((prev) => !prev);
                }
              }}
              aria-label="翻轉單字卡"
              className={`flashcard-inner cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
            >
              {/* Front Face */}
              <div className="flashcard-face surface-card flex flex-col justify-between rounded-2xl border-2 border-gold-500/40 p-7 shadow-lg">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                      Book {activeCard.bookId} · L{activeCard.lessonNumber}
                    </span>
                    {activeCard.isNavySpecial && (
                      <span className="badge-gold inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold">
                        <Anchor className="h-3 w-3" />
                        Navy Special
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(activeCard.word, speechRate);
                    }}
                    aria-label={`朗讀單字 ${activeCard.word}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0a1e3d] text-gold-300 hover:bg-[#143566] cursor-pointer"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                <div className="my-auto text-center space-y-2 py-6">
                  <p className="text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl">
                    {activeCard.word}
                  </p>
                  <p className="font-mono text-base font-semibold text-[var(--accent-gold)]">
                    {activeCard.ipa}
                  </p>
                  <p className="text-xs font-semibold text-[var(--text-muted)]">
                    {activeCard.pos} · {activeCard.category}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[var(--text-muted)]">
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>點擊翻轉檢視釋義、搭配詞與軍事例句</span>
                </div>
              </div>

              {/* Back Face */}
              <div className="flashcard-face flashcard-back flex flex-col justify-between rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-[#0a1e3d] to-[#13325f] p-7 text-slate-100 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-gold-300">
                    {activeCard.word} ({activeCard.pos})
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(`${activeCard.word}. ${activeCard.exampleEn}`, speechRate);
                    }}
                    aria-label="朗讀單字與例句"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-navy-950 hover:bg-gold-300 cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>

                <div className="my-auto space-y-3 py-3">
                  {!immersionMode && (
                    <p className="text-2xl font-extrabold text-gold-300 sm:text-3xl">
                      {activeCard.meaningZh}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed text-slate-200">
                    {activeCard.definitionEn}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeCard.collocations.map((c) => (
                      <span
                        key={c}
                        className="rounded-md border border-gold-300/35 bg-white/10 px-2.5 py-0.5 font-mono text-xs text-gold-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                  <div className="rounded-xl border border-white/15 bg-black/25 p-3.5 text-sm">
                    <p className="font-semibold text-white">{activeCard.exampleEn}</p>
                    {!immersionMode && (
                      <p className="mt-1 text-xs text-slate-300">{activeCard.exampleZh}</p>
                    )}
                  </div>
                </div>

                <p className="text-center text-[11px] text-slate-300">
                  請點下方熟練度按鈕進入下一張
                </p>
              </div>
            </div>
          </div>

          {/* Navigation + SRS Rating Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
              }}
              className="surface-card inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>上一張</span>
            </button>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleRate('new')}
                className="badge-danger rounded-xl px-4 py-2.5 text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                生疏（重排）
              </button>
              <button
                type="button"
                onClick={() => handleRate('learning')}
                className="badge-teal rounded-xl px-4 py-2.5 text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                複習中（+1天）
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="badge-success rounded-xl px-4 py-2.5 text-xs font-bold hover:opacity-90 cursor-pointer"
              >
                已精通（+7天）
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((prev) => (prev + 1) % filtered.length);
              }}
              className="surface-card inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
            >
              <span>下一張</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="vocab-table-caption"
          className="table-wrapper scroller"
        >
          <table className="alc-table">
            <caption id="vocab-table-caption">軍用與海軍高頻單字檢索表（{filtered.length} 詞）</caption>
            <thead>
              <tr>
                <th scope="col">單字</th>
                <th scope="col">冊 / 課</th>
                <th scope="col">音標與詞性</th>
                <th scope="col">釋義</th>
                <th scope="col">美軍／海軍例句</th>
                <th scope="col">熟練度</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const st = progress.vocabProgress[v.id]?.status ?? 'new';
                return (
                  <tr key={v.id}>
                    <th scope="row">
                      <div className="flex items-center gap-1.5">
                        <span>{v.word}</span>
                        {v.isNavySpecial && (
                          <Anchor className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-label="海軍特化" />
                        )}
                      </div>
                    </th>
                    <td data-label="冊 / 課" className="font-mono text-xs whitespace-nowrap">
                      B{v.bookId} · L{v.lessonNumber}
                    </td>
                    <td data-label="音標與詞性" className="font-mono text-xs">
                      <span className="text-[var(--accent-gold)]">{v.ipa}</span>
                      <span className="ml-1.5 text-[var(--text-muted)]">{v.pos}</span>
                    </td>
                    <td data-label="釋義" className="text-xs font-semibold">
                      {immersionMode ? v.definitionEn : v.meaningZh}
                    </td>
                    <td data-label="例句" className="text-xs">
                      <div className="flex items-start gap-2">
                        <span>{v.exampleEn}</span>
                        <button
                          type="button"
                          onClick={() => speakText(`${v.word}. ${v.exampleEn}`, speechRate)}
                          aria-label={`朗讀 ${v.word}`}
                          className="shrink-0 rounded p-1 text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                    <td data-label="熟練度">
                      <div className="flex gap-1">
                        {(['new', 'learning', 'mastered'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => onRateVocab(v.id, s)}
                            className={`rounded px-2 py-0.5 text-[10px] font-bold cursor-pointer ${
                              st === s
                                ? s === 'mastered'
                                  ? 'badge-success'
                                  : s === 'learning'
                                  ? 'badge-teal'
                                  : 'badge-danger'
                                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                            }`}
                          >
                            {s === 'mastered' ? '精通' : s === 'learning' ? '複習' : '新'}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
