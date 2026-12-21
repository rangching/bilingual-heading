import {
  Anchor,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
  Target,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import {
  CURRICULUM_STATS,
  LEVEL_I_BOOKS,
  LEVEL_II_BOOKS,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  LEVEL_V_BOOKS,
  TRACK_META,
} from '../data/books';
import type { CloudSyncStatus, SchoolPublicConfig, StudentIdentity } from '../types/analytics';
import type { AdvancedBook, AppProgressState, AppView, Book } from '../types/curriculum';
import { RocnaCrest } from './RocnaCrest';

interface DashboardViewProps {
  progress: AppProgressState;
  immersionMode: boolean;
  studentIdentity: StudentIdentity | null;
  schoolConfig: SchoolPublicConfig;
  syncStatus: CloudSyncStatus;
  onOpenCheckIn: () => void;
  onOpenBook: (bookId: number, lessonNumber?: 1 | 2 | 3 | 4) => void;
  onStartPlacement: () => void;
  onNavigate: (view: AppView) => void;
}

export function DashboardView({
  progress,
  immersionMode,
  studentIdentity,
  schoolConfig,
  syncStatus,
  onOpenCheckIn,
  onOpenBook,
  onStartPlacement,
  onNavigate,
}: DashboardViewProps) {
  const completedCount = progress.completedLessons.length;
  const masteredVocabCount = Object.values(progress.vocabProgress).filter(
    (v) => v.status === 'mastered'
  ).length;
  const latestExam = progress.examHistory[0];
  const overallPct = Math.round((completedCount / CURRICULUM_STATS.totalLessons) * 100);
  const assignedMeta = progress.assignedTrack ? TRACK_META[progress.assignedTrack] : null;

  const renderBasicBookCard = (book: Book) => {
    const doneInBook = book.lessons.filter((l) =>
      progress.completedLessons.includes(l.id)
    ).length;
    const masteredInBook = book.vocabulary.filter(
      (v) => progress.vocabProgress[v.id]?.status === 'mastered'
    ).length;
    const pct = Math.round((doneInBook / 4) * 100);

    return (
      <button
        key={book.id}
        type="button"
        onClick={() => onOpenBook(book.id, 1)}
        className="group surface-card flex h-full flex-col rounded-xl p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500/70 hover:shadow-md cursor-pointer"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0a1e3d] font-mono text-xs font-extrabold text-gold-300 ring-1 ring-gold-400/50">
              B{String(book.id).padStart(2, '0')}
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                ECL {book.eclTarget}
              </p>
              <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-navy)]">
                {book.titleEn}
              </h3>
            </div>
          </div>
          {doneInBook === 4 && (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-label="本冊已修畢" />
          )}
        </div>

        {!immersionMode && (
          <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
            {book.titleZh}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="badge-teal rounded-md px-2 py-0.5 text-[11px] font-semibold">
            {book.primaryTense.split('&')[0].trim()}
          </span>
        </div>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
            <span>課次 {doneInBook}/4</span>
            <span>單字 {masteredInBook}/{book.vocabulary.length}</span>
          </div>
          <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-elevated)]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#102b54] to-[#c8a03e] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </button>
    );
  };

  const renderAdvancedBookCard = (book: AdvancedBook) => {
    const masteredInBook = book.vocabulary.filter(
      (v) => progress.vocabProgress[v.id]?.status === 'mastered'
    ).length;
    const isReserve = book.track === 'reserve';

    return (
      <button
        key={book.id}
        type="button"
        onClick={() => onOpenBook(book.id, 1)}
        className="group surface-card flex h-full flex-col rounded-xl p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-gold-500/70 hover:shadow-md cursor-pointer"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-extrabold ring-1 ${
                isReserve
                  ? 'bg-[#173a6e] text-gold-300 ring-gold-400/50'
                  : 'bg-[#061327] text-amber-300 ring-amber-400/70'
              }`}
            >
              B{String(book.id).padStart(2, '0')}
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-wider text-[var(--accent-gold)] uppercase">
                ECL {book.eclTarget} · {isReserve ? '儲備班' : book.level === 5 ? '精進班 L5' : '精進班 L4'}
              </p>
              <h3 className="text-sm font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-navy)]">
                {book.titleEn}
              </h3>
            </div>
          </div>
        </div>

        {!immersionMode && (
          <p className="mt-2 text-xs font-medium text-[var(--text-secondary)]">
            {book.titleZh}
          </p>
        )}

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          <span className="badge-gold rounded-md px-2 py-0.5 text-[11px] font-semibold">
            {book.primaryTense.split(',')[0].split('&')[0].trim()}
          </span>
        </div>

        <div className="mt-auto pt-4 flex items-center justify-between text-[11px] font-medium text-[var(--text-muted)]">
          <span>{book.patterns.length} 句型 · {book.quizzes.length} 題</span>
          <span>單字 {masteredInBook}/{book.vocabulary.length}</span>
        </div>
      </button>
    );
  };

  return (
    <div className="space-y-7">
      {/* ROCNA × DLIELC Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-gold-500/40 bg-gradient-to-br from-[#061327] via-[#0a1e3d] to-[#143566] p-6 text-slate-100 shadow-xl sm:p-8">
        <div className="nautical-grid pointer-events-none absolute inset-0" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">
              <Compass className="h-3.5 w-3.5" />
              <span>DLIELC ALC Books 1–30 · 三班分級研習系統</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              {schoolConfig.schoolName}
              <span className="mt-1 block text-gold-300">
                ALC Book 1–30 分級軍事英語平台
              </span>
            </h1>
            {!immersionMode ? (
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                完整涵蓋 <strong>初級班（B1–12）</strong>、<strong>儲備班（B13–18）</strong>、<strong>精進班（B19–30）</strong>共
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalBooks} 冊 {CURRICULUM_STATS.totalLessons} 課</strong>、
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalReadings} 篇閱讀</strong>、
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalListening} 題聽力</strong>、
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalDrills} 題操練</strong>、
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalVocab} 詞</strong>與
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalQuizzes} 題</strong>分級題庫。
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Immersion Mode active. Take the 24-question placement test to unlock your recommended ALC track across Books 1–30 ({CURRICULUM_STATS.totalVocab} vocab, {CURRICULUM_STATS.totalQuizzes} questions).
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={onStartPlacement}
                className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 shadow-md transition hover:bg-gold-300 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" />
                <span>
                  {assignedMeta ? '重新進行 24 題分級前測' : '開始 24 題跨級分級前測'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenBook(progress.lastBookId, progress.lastLessonNumber)}
                className="inline-flex items-center gap-2 rounded-xl border border-gold-300/60 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <BookOpen className="h-4 w-4 text-gold-300" />
                <span>繼續研習 Book {progress.lastBookId}</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gold-400/35 bg-navy-950/60 p-5 backdrop-blur-sm lg:flex-col lg:items-center lg:text-center">
            <RocnaCrest className="h-16 w-16 sm:h-20 sm:w-20" />
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-gold-300 uppercase">
                {assignedMeta ? assignedMeta.labelEn : 'LEVEL I–V'}
              </p>
              <p className="text-2xl font-extrabold text-white">
                {assignedMeta ? assignedMeta.labelZh : `${overallPct}%`}
              </p>
              <p className="text-xs text-slate-300">
                {assignedMeta
                  ? `前測 ${progress.placementScore} 分 · ${assignedMeta.bookRange.split('（')[0]}`
                  : `基礎課進度 ${completedCount}/${CURRICULUM_STATS.totalLessons}`}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Dual Status Strip: Student Check-In + 3-Track Placement */}
      <div className="grid gap-3 lg:grid-cols-2">
        <section
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
            studentIdentity
              ? 'surface-elevated border-emerald-500/35'
              : 'surface-card border-gold-500/45'
          }`}
        >
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            {studentIdentity ? (
              <>
                <UserCheck className="h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <p className="font-bold text-[var(--text-primary)]">
                    {studentIdentity.classCohort} · {studentIdentity.studentId} {studentIdentity.displayName}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {studentIdentity.mode === 'firebase'
                      ? syncStatus === 'syncing'
                        ? '正在同步進度至雲端…'
                        : '已連線 Firebase 雲端統計'
                      : '本機示範登記中（可在教官後台查看）'}
                  </p>
                </div>
              </>
            ) : (
              <>
                <UserPlus className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
                <div>
                  <p className="font-bold text-[var(--text-primary)]">
                    簡單登記（班隊・學號・姓名）
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    官校與技校學生皆適用，免通行碼、免密碼。
                  </p>
                </div>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onOpenCheckIn}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
              studentIdentity
                ? 'border border-[var(--border-strong)] bg-[var(--bg-surface)] hover:border-gold-500'
                : 'bg-gold-400 text-navy-950 hover:bg-gold-300'
            }`}
          >
            {studentIdentity ? '更新學籍' : '立即登記'}
          </button>
        </section>

        <section
          className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 ${
            assignedMeta
              ? 'surface-elevated border-sky-500/35'
              : 'surface-card border-sky-500/45'
          }`}
        >
          <div className="flex items-center gap-3 text-xs sm:text-sm">
            <GraduationCap className="h-5 w-5 shrink-0 text-sky-500" />
            <div>
              {assignedMeta ? (
                <>
                  <p className="font-bold text-[var(--text-primary)]">
                    目前分級：{assignedMeta.labelZh}（前測 {progress.placementScore} 分）
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    推薦題庫：{assignedMeta.bookRange}，可向上跨級挑戰
                  </p>
                </>
              ) : (
                <>
                  <p className="font-bold text-[var(--text-primary)]">
                    尚未完成分級前測（初級／儲備／精進班）
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    分級區間：初級 20–40 · 儲備 35–60 · 精進 65–79+（自動切點：&lt;{schoolConfig.reserveCutoff} / {schoolConfig.reserveCutoff}–{schoolConfig.advancedCutoff - 1} / ≥{schoolConfig.advancedCutoff}）
                  </p>
                </>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={() => (assignedMeta ? onNavigate('exam') : onStartPlacement())}
            className="rounded-lg bg-[#0a1e3d] px-3.5 py-2 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
          >
            {assignedMeta ? '前往專屬題庫' : '立即測驗分班'}
          </button>
        </section>
      </div>

      {/* 4 Key Readiness Stat Cards */}
      <section aria-label="學習戰力指標" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">實作操練完成度</span>
            <BookOpen className="h-5 w-5 text-[var(--accent-navy)]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
            {progress.completedReadings.length +
              progress.completedListeningIds.length +
              progress.completedDrillIds.length}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">
              / {CURRICULUM_STATS.totalReadings + CURRICULUM_STATS.totalListening + CURRICULUM_STATS.totalDrills}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            閱讀 {progress.completedReadings.length}/{CURRICULUM_STATS.totalReadings} · 聽力 {progress.completedListeningIds.length}/{CURRICULUM_STATS.totalListening} · 操練 {progress.completedDrillIds.length}/{CURRICULUM_STATS.totalDrills}
          </p>
        </div>

        <div className="surface-card rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">軍用單字精通</span>
            <Layers className="h-5 w-5 text-[var(--accent-gold)]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
            {masteredVocabCount}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">
              / {CURRICULUM_STATS.totalVocab}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            含 {CURRICULUM_STATS.totalNavyVocab} 個海軍特化高頻詞
          </p>
        </div>

        <div className="surface-card rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">錯題本待複習</span>
            <Target className="h-5 w-5 text-rose-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
            {progress.wrongQuestionIds.length}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">題</span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('exam')}
            className="mt-1 text-xs font-semibold text-[var(--accent-navy)] hover:underline cursor-pointer"
          >
            前往錯題專攻 →
          </button>
        </div>

        <div className="surface-card rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">最近預估 ECL</span>
            <Award className="h-5 w-5 text-emerald-500" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
            {latestExam ? latestExam.eclEstimate : progress.placementScore ?? '—'}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">/ 100</span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {latestExam
              ? `上次答對 ${latestExam.correctCount}/${latestExam.totalQuestions} 題`
              : progress.placementScore !== null
              ? '來自最近一次分級前測'
              : '完成任一測驗即可計算'}
          </p>
        </div>
      </section>

      {/* Track 3B: Level V High-Target Sprint (Books 25–30) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Award className="h-5 w-5 text-amber-400" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                精進班 · Level V 高標衝刺與聯戰戰略（Books 25–30）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                目標 ECL 80–95+（精進班高標衝刺）：潛艦核能、航安技令、未來完成進行式、使役結構、水翼工程、完成不定詞／動名詞與主動詞一致
              </p>
            )}
          </div>
          <span className="rounded-full bg-gold-400 px-3 py-1 font-mono text-xs font-extrabold text-navy-950">
            120 詞 · 90 題 Level V 題庫
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_V_BOOKS.map(renderAdvancedBookCard)}
        </div>
      </section>

      {/* Track 3A: Level IV Advanced (Books 19–24) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-amber-500" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                精進班 · Level IV 高階句型與閱讀推論（Books 19–24）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                目標 ECL 65–79（精進班核心）：第三類假設、假設法、倒裝條件句、否定倒裝、高階慣用語與軍事閱讀推論
              </p>
            )}
          </div>
          <span className="rounded-full bg-[#0a1e3d] px-3 py-1 font-mono text-xs font-semibold text-gold-300">
            120 詞 · 90 題 Level IV 題庫
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_IV_BOOKS.map(renderAdvancedBookCard)}
        </div>
      </section>

      {/* Track 2: Level III Reserve (Books 13–18) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Anchor className="h-5 w-5 text-[var(--accent-gold)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                儲備班 · Level III 進階文法與實戰（Books 13–18）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                目標 ECL 35–60：被動語態、第二類假設、過去情態動詞、附加問句、使役動詞與動名詞／不定詞
              </p>
            )}
          </div>
          <span className="badge-gold rounded-full px-3 py-1 font-mono text-xs font-semibold">
            120 詞 · 90 題進階題庫
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_III_BOOKS.map(renderAdvancedBookCard)}
        </div>
      </section>

      {/* Track 1: Basic Level I & II (Books 1–12) */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[var(--accent-navy)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                初級班 · Level I–II 基礎軍語與核心時態（Books 1–12）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                目標 ECL 20–40：完整 48 課精編教材、三大基礎時態、完成式與 12 段 Lackland AFB 情境對話
              </p>
            )}
          </div>
          <span className="badge-teal rounded-full px-3 py-1 font-mono text-xs font-semibold">
            312 詞 · 120 題基礎題庫
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...LEVEL_I_BOOKS, ...LEVEL_II_BOOKS].map(renderBasicBookCard)}
        </div>
      </section>
    </div>
  );
}
