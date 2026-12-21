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
  Target,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import { ALL_BOOKS, CURRICULUM_STATS, LEVEL_I_BOOKS, LEVEL_II_BOOKS } from '../data/books';
import type { CloudSyncStatus, StudentIdentity } from '../types/analytics';
import type { AppProgressState, AppView, Book } from '../types/curriculum';
import { RocnaCrest } from './RocnaCrest';

interface DashboardViewProps {
  progress: AppProgressState;
  immersionMode: boolean;
  studentIdentity: StudentIdentity | null;
  syncStatus: CloudSyncStatus;
  onOpenCheckIn: () => void;
  onOpenBook: (bookId: number, lessonNumber?: 1 | 2 | 3 | 4) => void;
  onNavigate: (view: AppView) => void;
}

export function DashboardView({
  progress,
  immersionMode,
  studentIdentity,
  syncStatus,
  onOpenCheckIn,
  onOpenBook,
  onNavigate,
}: DashboardViewProps) {
  const completedCount = progress.completedLessons.length;
  const masteredVocabCount = Object.values(progress.vocabProgress).filter(
    (v) => v.status === 'mastered'
  ).length;
  const latestExam = progress.examHistory[0];
  const overallPct = Math.round((completedCount / CURRICULUM_STATS.totalLessons) * 100);

  const renderBookCard = (book: Book) => {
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
          <span className="badge-gold rounded-md px-2 py-0.5 text-[11px] font-semibold">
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

  return (
    <div className="space-y-8">
      {/* ROCNA × DLIELC Hero Banner */}
      <section className="relative overflow-hidden rounded-2xl border border-gold-500/40 bg-gradient-to-br from-[#061327] via-[#0a1e3d] to-[#143566] p-6 text-slate-100 shadow-xl sm:p-8">
        <div className="nautical-grid pointer-events-none absolute inset-0" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-1 text-xs font-semibold text-gold-300">
              <Compass className="h-3.5 w-3.5" />
              <span>Lackland AFB · DLIELC ALC 2nd Edition Official Scope</span>
            </div>
            <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
              中華民國海軍軍官學校
              <span className="mt-1 block text-gold-300">
                ALC Book 1–12 軍事英語研習平台
              </span>
            </h1>
            {!immersionMode ? (
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                由德州拉克蘭空軍基地（Lackland AFB）DLIELC 課綱完整編纂，涵蓋 Level I（Books 1–6）與 Level II（Books 7–12）共
                <strong className="mx-1 text-gold-300">48 課</strong>核心句型、
                <strong className="mx-1 text-gold-300">12 大時態演進</strong>、
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalVocab} 個</strong>高頻軍用與海軍特化單字，以及
                <strong className="mx-1 text-gold-300">{CURRICULUM_STATS.totalQuizzes} 題</strong> ALCPT / ECL 實戰評量。
              </p>
            ) : (
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Immersion Mode is active. Complete all 48 lessons, 12 core tense structures,{' '}
                {CURRICULUM_STATS.totalVocab} military & naval vocabulary items, and{' '}
                {CURRICULUM_STATS.totalQuizzes} ECL/ALCPT practice items.
              </p>
            )}
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenBook(progress.lastBookId, progress.lastLessonNumber)}
                className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-md transition hover:bg-gold-300 cursor-pointer"
              >
                <BookOpen className="h-4 w-4" />
                <span>
                  繼續研習 Book {progress.lastBookId} · L{progress.lastLessonNumber}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="inline-flex items-center gap-2 rounded-xl border border-gold-300/60 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 cursor-pointer"
              >
                <GraduationCap className="h-4 w-4 text-gold-300" />
                <span>進入 ECL / ALCPT 模擬考</span>
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-gold-400/35 bg-navy-950/60 p-5 backdrop-blur-sm lg:flex-col lg:items-center lg:text-center">
            <RocnaCrest className="h-16 w-16 sm:h-20 sm:w-20" />
            <div>
              <p className="font-mono text-xs font-semibold tracking-widest text-gold-300 uppercase">
                READINESS
              </p>
              <p className="text-3xl font-extrabold text-white">{overallPct}%</p>
              <p className="text-xs text-slate-300">
                整體修課進度（{completedCount}/{CURRICULUM_STATS.totalLessons}）
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Student Lightweight Check-In Banner */}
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
                  已登記學員：{studentIdentity.classCohort} · {studentIdentity.studentId} {studentIdentity.displayName}
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  {studentIdentity.mode === 'firebase'
                    ? syncStatus === 'syncing'
                      ? '正在同步最新學習進度至 Firebase 雲端…'
                      : syncStatus === 'error'
                      ? '雲端同步暫時異常（進度已安全保存於本機）'
                      : '已即時連線雲端：進度與測驗成績將自動彙整至教官後台'
                    : '本機示範登記中：你可在「教官後台」即時檢視自己的統計數據'}
                </p>
              </div>
            </>
          ) : (
            <>
              <UserPlus className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
              <div>
                <p className="font-bold text-[var(--text-primary)]">
                  免記密碼輕量登記，將你的自學進度與成績納入班隊統計
                </p>
                <p className="text-xs text-[var(--text-secondary)]">
                  不登記亦可自由使用本機自學；點擊右側輸入「校方通行碼＋年班＋學號＋姓名」即可同步。
                </p>
              </div>
            </>
          )}
        </div>
        <div className="flex items-center gap-2">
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
          <button
            type="button"
            onClick={() => onNavigate('instructor')}
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-bold text-[var(--accent-navy)] hover:border-gold-500 cursor-pointer"
          >
            教官後台
          </button>
        </div>
      </section>

      {/* 4 Key Readiness Stat Cards */}
      <section aria-label="學習戰力指標" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="surface-card rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[var(--text-muted)]">已修畢課次</span>
            <BookOpen className="h-5 w-5 text-[var(--accent-navy)]" />
          </div>
          <p className="mt-2 font-mono text-2xl font-extrabold text-[var(--text-primary)]">
            {completedCount}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">
              / {CURRICULUM_STATS.totalLessons}
            </span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            含 {CURRICULUM_STATS.totalPatterns} 組核心句型結構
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
            {latestExam ? latestExam.eclEstimate : '—'}{' '}
            <span className="text-sm font-medium text-[var(--text-muted)]">/ 100</span>
          </p>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            {latestExam
              ? `上次答對 ${latestExam.correctCount}/${latestExam.totalQuestions} 題`
              : '完成任一模擬考即可計算'}
          </p>
        </div>
      </section>

      {/* Level I Books 1–6 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[var(--accent-navy)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                Level I · 基礎軍語與三大時態（Books 1–6）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                對應目標 ECL 10–48：教室指令、營舍生活、現在簡單式、進行式、過去式與未來式 will
              </p>
            )}
          </div>
          <span className="badge-teal rounded-full px-3 py-1 font-mono text-xs font-semibold">
            {LEVEL_I_BOOKS.reduce((s, b) => s + b.vocabulary.length, 0)} 詞 · 60 題測驗
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_I_BOOKS.map(renderBookCard)}
        </div>
      </section>

      {/* Level II Books 7–12 */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Anchor className="h-5 w-5 text-[var(--accent-gold)]" />
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                Level II · 進階文法、完成式與艦務實戰（Books 7–12）
              </h2>
            </div>
            {!immersionMode && (
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                對應目標 ECL 45–75：比較級、be going to、過去進行式、現在完成式、關係子句、條件句與過去完成式
              </p>
            )}
          </div>
          <span className="badge-gold rounded-full px-3 py-1 font-mono text-xs font-semibold">
            {LEVEL_II_BOOKS.reduce((s, b) => s + b.vocabulary.length, 0)} 詞 · 60 題測驗
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LEVEL_II_BOOKS.map(renderBookCard)}
        </div>
      </section>

      {/* Quick Utility Strip */}
      <section className="surface-elevated grid gap-3 rounded-xl p-4 sm:grid-cols-3">
        <button
          type="button"
          onClick={() => onNavigate('tenses')}
          className="surface-card flex items-center justify-between rounded-lg p-3 text-left transition hover:border-gold-500/60 cursor-pointer"
        >
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">跨冊時態矩陣</p>
            <p className="text-xs text-[var(--text-secondary)]">12 大時態總覽與易混淆對比</p>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--accent-gold)]" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('vocab')}
          className="surface-card flex items-center justify-between rounded-lg p-3 text-left transition hover:border-gold-500/60 cursor-pointer"
        >
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">SRS 單字翻轉卡</p>
            <p className="text-xs text-[var(--text-secondary)]">Leitner 分級熟練度追蹤</p>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--accent-gold)]" />
        </button>
        <button
          type="button"
          onClick={() => onNavigate('navy')}
          className="surface-card flex items-center justify-between rounded-lg p-3 text-left transition hover:border-gold-500/60 cursor-pointer"
        >
          <div>
            <p className="text-sm font-bold text-[var(--text-primary)]">海軍軍階與縮寫專區</p>
            <p className="text-xs text-[var(--text-secondary)]">國軍／美軍 O-1~O-10 & E-1~E-9</p>
          </div>
          <ArrowRight className="h-4 w-4 text-[var(--accent-gold)]" />
        </button>
      </section>

      <p className="text-center text-xs text-[var(--text-muted)]">
        已載入 {ALL_BOOKS.length} 冊 × {CURRICULUM_STATS.totalLessons} 課完整教材 · 所有進度皆自動儲存於瀏覽器本機（localStorage）
      </p>
    </div>
  );
}
