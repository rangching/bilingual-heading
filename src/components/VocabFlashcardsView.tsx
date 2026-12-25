import { useMemo, useState } from 'react';
import {
  Anchor,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Headphones,
  RotateCw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_ADVANCED_BOOKS, ALL_BOOKS, ALL_VOCAB } from '../data/books';
import type {
  AppProgressState,
  SpeechRate,
  SrsStatus,
  VocabCategory,
  VocabItem,
} from '../types/curriculum';
import { checkUserAnswer } from '../utils/grader';
import { speakText, vocabParts } from '../utils/speech';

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
  const [mode, setMode] = useState<'flashcards' | 'dictation' | 'list'>('flashcards');
  const [dictInput, setDictInput] = useState('');
  const [dictResult, setDictResult] = useState<boolean | null>(null);
  const [bookFilter, setBookFilter] = useState<'all' | number>('all');
  const [catFilter, setCatFilter] = useState<'all' | 'navy' | VocabCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | SrsStatus>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  /** 手機把三個下拉選單收起來，讓卡片往上移；桌機一律顯示。 */
  const [showFilters, setShowFilters] = useState(false);
  /** 聽寫答對後先留住這一題：評分會讓它離開「新詞」清單，畫面不能直接跳到下一題。 */
  const [solvedCard, setSolvedCard] = useState<VocabItem | null>(null);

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
  const dictCard = solvedCard ?? activeCard;

  const resetPosition = () => {
    setCardIndex(0);
    setIsFlipped(false);
    setDictInput('');
    setDictResult(null);
    setSolvedCard(null);
  };

  const activeFilterCount = [bookFilter, catFilter, statusFilter].filter((f) => f !== 'all').length;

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
    // 評分後不符合熟練度篩選的卡會離開清單，下一張自動遞補到同一個位置，不能再加 1
    const leavesList = statusFilter !== 'all' && status !== statusFilter;
    setCardIndex(leavesList ? safeIndex : (safeIndex + 1) % filtered.length);
  };

  const checkDictation = () => {
    if (!dictInput.trim() || !dictCard || solvedCard) return;
    const ok = checkUserAnswer(dictInput, [dictCard.word]);
    setDictResult(ok);
    if (ok) {
      setSolvedCard(dictCard);
      onRateVocab(dictCard.id, 'learning');
    }
  };

  const moveDictation = (step: 1 | -1) => {
    const solvedLeft = solvedCard !== null && !filtered.some((v) => v.id === solvedCard.id);
    setDictInput('');
    setDictResult(null);
    setSolvedCard(null);
    if (!filtered.length) return;
    // 答對的題目已離開清單時，下一題就在原位置
    const next = solvedLeft && step === 1 ? safeIndex : safeIndex + step;
    setCardIndex((next + filtered.length) % filtered.length);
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
              <strong className="text-[var(--success-text)]">{stats.mastered}</strong> · 複習中{' '}
              <strong className="text-[var(--teal-accent)]">{stats.learning}</strong> · 待學習{' '}
              <strong>{stats.fresh}</strong>
            </p>
          </div>
          <div className="flex rounded-xl bg-[var(--bg-elevated)] p-1">
            <button
              type="button"
              onClick={() => setMode('flashcards')}
              className={`rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'flashcards'
                  ? 'bg-[#0a1e3d] text-gold-300'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              翻轉字卡
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('dictation');
                setDictInput('');
                setDictResult(null);
                setSolvedCard(null);
              }}
              className={`inline-flex items-center gap-1 rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
                mode === 'dictation'
                  ? 'bg-[#0a1e3d] text-gold-300'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Headphones className="h-3.5 w-3.5" />
              <span>拼寫聽寫</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('list')}
              className={`rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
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
                resetPosition();
              }}
              placeholder="搜尋單字或中文..."
              aria-label="搜尋單字"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] min-h-9 pl-9 pr-3 py-2 text-xs text-[var(--text-primary)]"
            />
          </div>

          <button
            type="button"
            aria-expanded={showFilters}
            onClick={() => setShowFilters((prev) => !prev)}
            className="min-h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-left text-sm font-semibold text-[var(--text-primary)] sm:hidden cursor-pointer"
          >
            篩選冊別、分類與熟練度{activeFilterCount > 0 ? `（已選 ${activeFilterCount} 項）` : ''}
            <span aria-hidden="true" className="float-right">{showFilters ? '▴' : '▾'}</span>
          </button>

          <select
            value={bookFilter}
            onChange={(e) => {
              setBookFilter(e.target.value === 'all' ? 'all' : Number(e.target.value));
              resetPosition();
            }}
            aria-label="依冊別篩選"
            className={`${showFilters ? '' : 'max-sm:hidden'} rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]`}
          >
            <option value="all">全部冊別 (Books 1–30)</option>
            <optgroup label="初級班（Books 1–12）">
              {ALL_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id} ({b.vocabulary.length} 詞)
                </option>
              ))}
            </optgroup>
            <optgroup label="儲備班／精進班（Books 13–30）">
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
              resetPosition();
            }}
            aria-label="依主題分類篩選"
            className={`${showFilters ? '' : 'max-sm:hidden'} rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]`}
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
              resetPosition();
            }}
            aria-label="依熟練度篩選"
            className={`${showFilters ? '' : 'max-sm:hidden'} rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]`}
          >
            <option value="all">全部熟練度</option>
            <option value="new">新詞（未評分）</option>
            <option value="learning">複習中（需加強）</option>
            <option value="mastered">已精通</option>
          </select>
        </div>
      </section>

      {filtered.length === 0 && !(mode === 'dictation' && solvedCard) ? (
        <div className="surface-card rounded-2xl py-16 text-center text-sm text-[var(--text-muted)]">
          目前篩選條件下沒有符合的單字，請調整冊別或分類。
        </div>
      ) : mode === 'flashcards' && activeCard ? (
        <div className="mx-auto max-w-2xl space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-secondary)]">
            <span className="font-mono">
              CARD {safeIndex + 1} / {filtered.length}
            </span>
            <button
              type="button"
              onClick={() => setIsFlipped((prev) => !prev)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-sm font-bold text-[var(--accent-navy)] hover:underline cursor-pointer"
            >
              <RotateCw className="h-4 w-4" />
              {isFlipped ? '翻回單字面' : '翻面看解釋'}
            </button>
          </div>

          <div className="flashcard-scene">
            {/* 點卡片也能翻面；鍵盤與報讀軟體用上方的翻面按鈕。背對使用者的那一面設為 inert。 */}
            <div
              onClick={() => setIsFlipped((prev) => !prev)}
              className={`flashcard-inner cursor-pointer ${isFlipped ? 'is-flipped' : ''}`}
            >
              {/* Front Face */}
              <div inert={isFlipped} className="flashcard-face surface-card flex flex-col justify-between rounded-2xl border-2 border-gold-500/40 p-5 shadow-lg sm:p-7">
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
                  <p lang="en" className="text-4xl font-extrabold tracking-tight break-words text-[var(--text-primary)] sm:text-5xl">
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
              <div inert={!isFlipped} className="flashcard-face flashcard-back flex flex-col justify-between rounded-2xl border-2 border-gold-400 bg-gradient-to-br from-[#0a1e3d] to-[#13325f] p-5 text-slate-100 shadow-xl sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-gold-300">
                    <span lang="en">{activeCard.word}</span> ({activeCard.pos})
                  </span>
                  <div className="flex items-center gap-2">
                    {!immersionMode && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(vocabParts(activeCard, true), speechRate);
                        }}
                        aria-label={`中英對照朗讀 ${activeCard.word}`}
                        className="inline-flex h-9 items-center justify-center rounded-full border border-gold-300/60 px-3 text-xs font-bold text-gold-200 hover:bg-white/10 cursor-pointer"
                      >
                        中英
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        speakText(vocabParts(activeCard), speechRate);
                      }}
                      aria-label="朗讀單字與例句"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-gold-400 text-navy-950 hover:bg-gold-300 cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="my-auto space-y-3 py-3">
                  {!immersionMode && (
                    <p className="text-2xl font-extrabold text-gold-300 sm:text-3xl">
                      {activeCard.meaningZh}
                    </p>
                  )}
                  <p lang="en" className="text-sm leading-relaxed text-slate-200">
                    {activeCard.definitionEn}
                  </p>
                  <div lang="en" className="flex flex-wrap gap-1.5 pt-1">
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
                    <p lang="en" className="font-semibold text-white">{activeCard.exampleEn}</p>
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
          <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => {
                setIsFlipped(false);
                setCardIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
              }}
              className="surface-card inline-flex min-h-11 items-center justify-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>上一張</span>
            </button>

            {/* 手機：三顆評分等寬放第一列，上一張／下一張放第二列 */}
            <div className="order-first col-span-2 grid grid-cols-3 gap-2 sm:order-none sm:flex sm:items-center">
              <button
                type="button"
                onClick={() => handleRate('new')}
                className="badge-danger min-h-12 rounded-xl px-1.5 py-2 text-xs font-bold hover:opacity-90 sm:min-h-11 sm:px-4 cursor-pointer"
              >
                生疏（重排）
              </button>
              <button
                type="button"
                onClick={() => handleRate('learning')}
                className="badge-teal min-h-12 rounded-xl px-1.5 py-2 text-xs font-bold hover:opacity-90 sm:min-h-11 sm:px-4 cursor-pointer"
              >
                複習中（+1天）
              </button>
              <button
                type="button"
                onClick={() => handleRate('mastered')}
                className="badge-success min-h-12 rounded-xl px-1.5 py-2 text-xs font-bold hover:opacity-90 sm:min-h-11 sm:px-4 cursor-pointer"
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
              className="surface-card inline-flex min-h-11 items-center justify-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
            >
              <span>下一張</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : mode === 'dictation' && dictCard ? (
        <div className="mx-auto max-w-xl surface-card rounded-2xl border-2 border-gold-500/40 p-6 shadow-lg space-y-5">
          <div className="flex items-center justify-between">
            <span className="rounded-md bg-[#0a1e3d] px-2.5 py-0.5 font-mono text-xs font-bold text-gold-300">
              DICTATION {filtered.length ? safeIndex + 1 : 0} / {filtered.length} · B{dictCard.bookId}
            </span>
            <span className="badge-teal rounded px-2 py-0.5 text-[11px] font-bold">
              {dictCard.pos}
            </span>
          </div>

          <div className="text-center space-y-3 py-2">
            <p className="text-sm font-bold text-[var(--text-primary)]">
              {immersionMode ? <span lang="en">{dictCard.definitionEn}</span> : dictCard.meaningZh}
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => speakText(dictCard.word, speechRate)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0a1e3d] px-5 py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                <Volume2 className="h-4 w-4" />
                <span>播放單字發音</span>
              </button>
              <button
                type="button"
                onClick={() => speakText(dictCard.exampleEn, speechRate)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
              >
                <Headphones className="h-4 w-4 text-[var(--accent-gold)]" />
                <span>聽例句提示</span>
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              autoCapitalize="none"
              autoCorrect="off"
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              lang="en"
              value={dictInput}
              onChange={(e) => setDictInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') checkDictation();
              }}
              placeholder="聽音拼寫出英文單字..."
              aria-label="輸入聽寫單字"
              className="min-w-0 flex-1 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 font-mono text-sm"
            />
            <button
              type="button"
              onClick={checkDictation}
              className="rounded-xl bg-gold-400 px-5 py-2.5 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
            >
              檢查拼字
            </button>
          </div>

          {dictResult !== null && (
            <div className={`rounded-xl p-3.5 text-xs space-y-1 ${dictResult ? 'badge-success' : 'badge-danger'}`}>
              <div className="flex items-center gap-1.5 font-bold">
                {dictResult ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                <span>
                  {dictResult ? '拼寫正確！' : `拼寫有誤，正確拼法：${dictCard.word}`}
                </span>
              </div>
              <p className="font-mono"><span lang="en">{dictCard.word}</span> {dictCard.ipa}</p>
              <p lang="en">{dictCard.exampleEn}</p>
            </div>
          )}

          <div className="flex justify-between border-t border-[var(--border-subtle)] pt-3">
            <button
              type="button"
              onClick={() => moveDictation(-1)}
              className="rounded-lg border border-[var(--border-strong)] px-3.5 min-h-9 py-2 text-xs font-bold cursor-pointer"
            >
              ← 上一題
            </button>
            <button
              type="button"
              onClick={() => moveDictation(1)}
              className="rounded-lg bg-[#0a1e3d] px-3.5 min-h-9 py-2 text-xs font-bold text-gold-300 cursor-pointer"
            >
              下一題 →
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
                        <span lang="en">{v.word}</span>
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
                      {immersionMode ? <span lang="en">{v.definitionEn}</span> : v.meaningZh}
                    </td>
                    <td data-label="例句" className="text-xs">
                      <div className="flex items-start gap-2">
                        <span lang="en">{v.exampleEn}</span>
                        <button
                          type="button"
                          onClick={() => speakText(vocabParts(v), speechRate)}
                          aria-label={`朗讀 ${v.word}`}
                          className="shrink-0 rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                        </button>
                        {!immersionMode && (
                          <button
                            type="button"
                            onClick={() => speakText(vocabParts(v, true), speechRate)}
                            aria-label={`中英對照朗讀 ${v.word}`}
                            className="inline-flex h-9 shrink-0 items-center justify-center rounded px-1.5 text-[11px] font-bold text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                          >
                            中英
                          </button>
                        )}
                      </div>
                    </td>
                    <td data-label="熟練度">
                      <div className="flex gap-1">
                        {(['new', 'learning', 'mastered'] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => onRateVocab(v.id, s)}
                            className={`rounded px-2 min-h-9 py-0.5 text-[11px] font-bold cursor-pointer ${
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
