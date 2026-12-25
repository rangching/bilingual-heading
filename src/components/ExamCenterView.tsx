import { useEffect, useRef, useState } from 'react';
import {
  Award,
  CheckCircle2,
  CirclePlay,
  Clock,
  Eye,
  EyeOff,
  GraduationCap,
  Play,
  Rocket,
  RotateCcw,
  Sparkles,
  Star,
  Target,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  ALL_LISTENING_ITEMS,
  ALL_QUIZZES,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  LEVEL_V_BOOKS,
  TRACK_META,
  TRACK_QUIZZES,
  buildPlacementExam,
  getQuestionTrack,
} from '../data/books';
import { VIDEO_QUIZZES, getPublishedVideo } from '../data/videos';
import { ConfirmDialog } from './ConfirmDialog';
import { ListeningLabPanel } from './ListeningLabPanel';
import type { SchoolPublicConfig } from '../types/analytics';
import type {
  AppProgressState,
  ExamAttempt,
  PlacementBreakdown,
  QuizQuestion,
  QuizSkill,
  SpeechRate,
  TrackTier,
} from '../types/curriculum';
import { isVideoQuiz, shuffle, shuffleOptions } from '../utils/quizOptions';
import { speakText, stopSpeaking } from '../utils/speech';

interface ExamCenterViewProps {
  progress: AppProgressState;
  schoolConfig: SchoolPublicConfig;
  immersionMode: boolean;
  speechRate: SpeechRate;
  initialBookExamId?: number | null;
  autoStartPlacement?: boolean;
  onClearInitialBookExam: () => void;
  onClearAutoPlacement: () => void;
  onCompletePlacement: (
    score: number,
    track: TrackTier,
    breakdown: PlacementBreakdown
  ) => void;
  onCompleteListening: (listeningId: string) => void;
  onSubmitExam: (
    attempt: ExamAttempt,
    newWrongIds: string[],
    correctedIds: string[]
  ) => void;
  /** 作答中為 true；離開頁面前用來詢問使用者。 */
  onActiveChange: (active: boolean) => void;
}

const SKILL_LABELS: Record<QuizSkill, string> = {
  grammar: '文法結構 Grammar',
  tense: '時態判讀 Tense',
  vocabulary: '軍用字彙 Vocab',
  context: '實戰語境 Context',
};

/** 標示題目來自影片課，並連回影片。作答中開新分頁，避免離開測驗。 */
function VideoSource({ bookId, newTab = false }: { bookId: number; newTab?: boolean }) {
  return (
    <>
      <span className="badge-teal rounded px-2 py-0.5 text-[11px] font-bold">影片課題目</span>
      {getPublishedVideo(bookId) && (
        <a
          href={`#/videos/${bookId}`}
          {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}
          className="inline-flex min-h-11 items-center gap-1 text-xs font-bold text-[var(--accent-navy)] underline underline-offset-2 sm:min-h-0"
        >
          <CirclePlay className="h-3.5 w-3.5" />
          重看 Book {bookId} 影片{newTab ? '（新分頁）' : ''}
        </a>
      )}
    </>
  );
}

export function ExamCenterView({
  progress,
  schoolConfig,
  immersionMode,
  speechRate,
  initialBookExamId,
  autoStartPlacement,
  onClearInitialBookExam,
  onClearAutoPlacement,
  onCompletePlacement,
  onCompleteListening,
  onSubmitExam,
  onActiveChange,
}: ExamCenterViewProps) {
  const [stage, setStage] = useState<'lobby' | 'taking' | 'listening' | 'result'>('lobby');
  const [listeningPool, setListeningPool] = useState(ALL_LISTENING_ITEMS.slice(0, 10));
  const [examTitle, setExamTitle] = useState('');
  const [isPlacementRun, setIsPlacementRun] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [totalSeconds, setTotalSeconds] = useState(600);
  const [selectedBasicBook, setSelectedBasicBook] = useState<number>(1);
  const [selectedReserveBook, setSelectedReserveBook] = useState<number>(13);
  const [selectedAdvBook, setSelectedAdvBook] = useState<number>(19);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [lastPlacement, setLastPlacement] = useState<{
    score: number;
    track: TrackTier;
    breakdown: PlacementBreakdown;
  } | null>(null);
  const [wrongOnly, setWrongOnly] = useState(false);
  const [autoPlayAudio, setAutoPlayAudio] = useState(false);
  const [hideStemTranscript, setHideStemTranscript] = useState(false);
  const [stemRevealed, setStemRevealed] = useState(false);
  const [confirmingSubmit, setConfirmingSubmit] = useState(false);
  /** 手機把自動朗讀與盲聽收起來，讓題目往上移；桌機一律顯示。 */
  const [showSettings, setShowSettings] = useState(false);
  const questionRef = useRef<HTMLElement>(null);

  const startExam = (
    title: string,
    pool: QuizQuestion[],
    limitMinutes: number,
    placement = false
  ) => {
    if (!pool.length) return;
    setExamTitle(title);
    setIsPlacementRun(placement);
    setQuestions(pool.map(shuffleOptions));
    setAnswers({});
    setCurrentIdx(0);
    setTotalSeconds(limitMinutes * 60);
    setSecondsLeft(limitMinutes * 60);
    setWrongOnly(false);
    setStemRevealed(false);
    setLastPlacement(null);
    setStage('taking');
  };

  const launchPlacementTest = () => {
    startExam('ALCPT 24 題跨級分級前測', buildPlacementExam(), 18, true);
  };

  useEffect(() => {
    if (autoStartPlacement) {
      launchPlacementTest();
      onClearAutoPlacement();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartPlacement]);

  useEffect(() => {
    if (initialBookExamId) {
      const basic = ALL_BOOKS.find((b) => b.id === initialBookExamId);
      const adv = ALL_ADVANCED_BOOKS.find((b) => b.id === initialBookExamId);
      if (basic) {
        setSelectedBasicBook(basic.id);
        startExam(`Book ${basic.id} 單冊測驗`, basic.quizzes, 8);
      } else if (adv) {
        if (adv.track === 'reserve') setSelectedReserveBook(adv.id);
        else setSelectedAdvBook(adv.id);
        startExam(`Book ${adv.id} 高階單冊測驗`, adv.quizzes, 12);
      }
      onClearInitialBookExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialBookExamId]);

  /** 直接交卷。時間到會自動呼叫；按鈕交卷要先經過確認視窗。 */
  const finishExam = () => {
    setConfirmingSubmit(false);
    const skillBreakdown: Record<QuizSkill, { correct: number; total: number }> = {
      grammar: { correct: 0, total: 0 },
      tense: { correct: 0, total: 0 },
      vocabulary: { correct: 0, total: 0 },
      context: { correct: 0, total: 0 },
    };

    const tierBreakdown: PlacementBreakdown = {
      basic: { correct: 0, total: 0 },
      reserve: { correct: 0, total: 0 },
      advanced: { correct: 0, total: 0 },
    };

    let correctCount = 0;
    const newWrongIds: string[] = [];
    const correctedIds: string[] = [];

    for (const q of questions) {
      skillBreakdown[q.skill].total += 1;
      const tier = getQuestionTrack(q.bookId);
      tierBreakdown[tier].total += 1;

      const picked = answers[q.id];
      if (picked === q.correctIndex) {
        correctCount += 1;
        skillBreakdown[q.skill].correct += 1;
        tierBreakdown[tier].correct += 1;
        correctedIds.push(q.id);
      } else {
        newWrongIds.push(q.id);
      }
    }

    const eclEstimate = Math.round((correctCount / questions.length) * 100);
    const attempt: ExamAttempt = {
      id: `exam-${Date.now()}`,
      mode: examTitle,
      timestamp: new Date().toISOString(),
      totalQuestions: questions.length,
      correctCount,
      eclEstimate,
      durationSec: Math.max(1, totalSeconds - secondsLeft),
      skillBreakdown,
    };

    setLastAttempt(attempt);

    if (isPlacementRun) {
      const assigned: TrackTier =
        eclEstimate >= schoolConfig.advancedCutoff
          ? 'advanced'
          : eclEstimate >= schoolConfig.reserveCutoff
          ? 'reserve'
          : 'basic';
      setLastPlacement({ score: eclEstimate, track: assigned, breakdown: tierBreakdown });
      onCompletePlacement(eclEstimate, assigned, tierBreakdown);
    }

    onSubmitExam(attempt, newWrongIds, correctedIds);
    setStage('result');
  };

  useEffect(() => {
    if (stage !== 'taking') return;
    if (secondsLeft <= 0) {
      finishExam();
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, secondsLeft]);

  useEffect(() => {
    setStemRevealed(false);
    if (stage === 'taking' && autoPlayAudio && questions[currentIdx]) {
      speakText(questions[currentIdx].stemEn, speechRate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, currentIdx, autoPlayAudio]);

  // 換題後，題幹如果已經捲到固定列後面，就捲回題目開頭
  useEffect(() => {
    const article = questionRef.current;
    if (stage !== 'taking' || !article) return;
    const offset = parseFloat(getComputedStyle(article).scrollMarginTop) || 0;
    if (article.getBoundingClientRect().top < offset) article.scrollIntoView({ block: 'start' });
  }, [stage, currentIdx]);

  useEffect(() => {
    if (stage !== 'taking') stopSpeaking();
  }, [stage]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  // 作答中切換頁面由 App 詢問；關閉或重新整理分頁由瀏覽器詢問
  useEffect(() => {
    if (stage !== 'taking') return;
    onActiveChange(true);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => {
      onActiveChange(false);
      window.removeEventListener('beforeunload', warn);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage]);

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const renderTrackBadge = (track: TrackTier) => {
    const assigned = progress.assignedTrack;
    if (!assigned) return null;
    if (assigned === track) {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-gold-400 px-2.5 py-0.5 text-[11px] font-extrabold text-navy-950">
          <Star className="h-3 w-3 fill-current" />
          你的推薦專屬題庫
        </span>
      );
    }
    if (TRACK_META[track].order > TRACK_META[assigned].order) {
      return (
        <span className="badge-gold inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold">
          <Rocket className="h-3 w-3" />
          向上跨級挑戰
        </span>
      );
    }
    return (
      <span className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
        基礎複習區
      </span>
    );
  };

  if (stage === 'lobby') {
    const wrongPool = [...ALL_QUIZZES, ...VIDEO_QUIZZES].filter((q) =>
      progress.wrongQuestionIds.includes(q.id)
    );
    const wrongVideoQuizzes = wrongPool.filter(isVideoQuiz);
    const wrongVideoCount = wrongVideoQuizzes.length;
    const wrongVideoBooks = [...new Set(wrongVideoQuizzes.map((q) => q.bookId))].filter(getPublishedVideo);
    const assignedMeta = progress.assignedTrack ? TRACK_META[progress.assignedTrack] : null;

    return (
      <div className="space-y-6">
        {/* Placement Test Hero */}
        <section className="rounded-2xl border border-gold-500/50 bg-gradient-to-br from-[#061327] via-[#0a1e3d] to-[#163a6e] p-6 text-white shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/20 px-3 py-0.5 text-xs font-semibold text-gold-300 ring-1 ring-gold-400/40">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ALCPT 三班分級前測 · 初級 / 儲備 / 精進</span>
              </div>
              <h1 className="text-2xl font-extrabold sm:text-3xl">
                分級測驗與三班專屬題庫（{ALL_QUIZZES.length} 題）
              </h1>
              {!immersionMode && (
                <p className="text-xs leading-relaxed text-slate-200 sm:text-sm">
                  先完成 <strong>24 題跨級前測</strong>（初級 8 題＋儲備 8 題＋精進 8 題，限時 18 分鐘），系統即自動對應專屬班別題庫，並開放向上跨級挑戰。
                  班別區間：初級班 20–40｜儲備班 35–60｜精進班 65–79（含以上）（自動切點：&lt;{schoolConfig.reserveCutoff} 初級 · {schoolConfig.reserveCutoff}–{schoolConfig.advancedCutoff - 1} 儲備 · ≥{schoolConfig.advancedCutoff} 精進）
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={launchPlacementTest}
                  className="inline-flex items-center gap-2 rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 shadow-md hover:bg-gold-300 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>
                    {assignedMeta ? '重新進行 24 題前測升級' : '開始 24 題跨級分級前測'}
                  </span>
                </button>
                <span className="text-xs text-slate-300">
                  錯題本待複習：<strong className="text-gold-300">{wrongPool.length}</strong> 題
                </span>
              </div>
            </div>

            {assignedMeta && progress.placementBreakdown ? (
              <div className="min-w-[230px] rounded-2xl border border-gold-300/35 bg-black/30 p-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-gold-300">目前分級</span>
                  <span className="rounded-md bg-gold-400 px-2 py-0.5 text-xs font-extrabold text-navy-950">
                    {assignedMeta.labelZh}
                  </span>
                </div>
                <p className="font-mono text-2xl font-extrabold">
                  {progress.placementScore} <span className="text-xs font-normal text-slate-300">分</span>
                </p>
                <div className="space-y-1 text-[11px]">
                  {(['basic', 'reserve', 'advanced'] as const).map((tier) => {
                    const b = progress.placementBreakdown![tier];
                    const p = b.total ? Math.round((b.correct / b.total) * 100) : 0;
                    return (
                      <div key={tier} className="space-y-0.5">
                        <div className="flex justify-between text-slate-200">
                          <span>{TRACK_META[tier].labelZh}</span>
                          <span className="font-mono">
                            {b.correct}/{b.total} ({p}%)
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                          <div className="h-full rounded-full bg-gold-400" style={{ width: `${p}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="rounded-2xl border border-gold-300/35 bg-black/25 px-6 py-4 text-center">
                <p className="font-mono text-xs text-gold-300">分級狀態</p>
                <p className="mt-1 text-xl font-extrabold">尚未分級</p>
                <p className="mt-0.5 text-[11px] text-slate-300">建議先測 24 題定位程度</p>
              </div>
            )}
          </div>
        </section>

        {/* Three Track Exclusive Question Banks */}
        <section className="grid gap-4 lg:grid-cols-3">
          {/* Basic Track */}
          <article
            className={`surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4 ${
              progress.assignedTrack === 'basic' ? 'ring-2 ring-gold-400' : ''
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold">
                  Books 1–12 · ECL 20–40 · 120 題
                </span>
                {renderTrackBadge('basic')}
              </div>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                初級班專屬題庫
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {TRACK_META.basic.descriptionZh}
              </p>
              <select
                value={selectedBasicBook}
                onChange={(e) => setSelectedBasicBook(Number(e.target.value))}
                aria-label="選擇初級班冊別"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {ALL_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    Book {b.id} — {b.titleZh} (10題)
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const t = ALL_BOOKS.find((b) => b.id === selectedBasicBook) ?? ALL_BOOKS[0];
                  startExam(`初級班 Book ${t.id} 測驗`, t.quizzes, 8);
                }}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
              >
                單冊 10 題
              </button>
              <button
                type="button"
                onClick={() =>
                  startExam('初級班綜合模擬 (B1–B12)', shuffle(TRACK_QUIZZES.basic).slice(0, 20), 15)
                }
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>綜合 20 題</span>
              </button>
            </div>
          </article>

          {/* Reserve Track */}
          <article
            className={`surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4 ${
              progress.assignedTrack === 'reserve' ? 'ring-2 ring-gold-400' : ''
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="badge-gold rounded px-2 py-0.5 font-mono text-[11px] font-bold">
                  Books 13–18 · ECL 35–60 · 90 題
                </span>
                {renderTrackBadge('reserve')}
              </div>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                儲備班專屬題庫（Level III）
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {TRACK_META.reserve.descriptionZh}
              </p>
              <select
                value={selectedReserveBook}
                onChange={(e) => setSelectedReserveBook(Number(e.target.value))}
                aria-label="選擇儲備班冊別"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {LEVEL_III_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    Book {b.id} — {b.titleZh} (15題)
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const t = LEVEL_III_BOOKS.find((b) => b.id === selectedReserveBook) ?? LEVEL_III_BOOKS[0];
                  startExam(`儲備班 Book ${t.id} 測驗`, t.quizzes, 12);
                }}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
              >
                單冊 15 題
              </button>
              <button
                type="button"
                onClick={() =>
                  startExam('儲備班綜合模擬 (B13–B18)', shuffle(TRACK_QUIZZES.reserve).slice(0, 20), 15)
                }
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>綜合 20 題</span>
              </button>
            </div>
          </article>

          {/* Advanced Track */}
          <article
            className={`surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4 ${
              progress.assignedTrack === 'advanced' ? 'ring-2 ring-gold-400' : ''
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-[11px] font-bold text-gold-300">
                  Books 19–30 · ECL 65–95+ · {TRACK_QUIZZES.advanced.length} 題
                </span>
                {renderTrackBadge('advanced')}
              </div>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                精進班專屬題庫（Level IV–V）
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                {TRACK_META.advanced.descriptionZh}
              </p>
              <select
                value={selectedAdvBook}
                onChange={(e) => setSelectedAdvBook(Number(e.target.value))}
                aria-label="選擇精進班冊別"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {[...LEVEL_IV_BOOKS, ...LEVEL_V_BOOKS].map((b) => (
                  <option key={b.id} value={b.id}>
                    Book {b.id} (L{b.level}) — {b.titleZh} (15題)
                  </option>
                ))}
              </select>
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => {
                  const allAdv = [...LEVEL_IV_BOOKS, ...LEVEL_V_BOOKS];
                  const t = allAdv.find((b) => b.id === selectedAdvBook) ?? allAdv[0];
                  startExam(`精進班 Book ${t.id} 測驗`, t.quizzes, 12);
                }}
                className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] py-2.5 text-xs font-bold hover:border-gold-500 cursor-pointer"
              >
                單冊 15 題
              </button>
              <button
                type="button"
                onClick={() =>
                  startExam('精進班高階模擬 (B19–B30)', shuffle(TRACK_QUIZZES.advanced).slice(0, 20), 16)
                }
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-gold-400 py-2.5 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>高階 20 題</span>
              </button>
            </div>
          </article>
        </section>

        {/* Cross-Level Sprint, Listening Lab & Wrong Book */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="surface-card flex flex-col justify-between gap-3 rounded-2xl border-2 border-gold-500/40 p-5">
            <div className="space-y-1">
              <span className="rounded bg-gold-400 px-2 py-0.5 font-mono text-[11px] font-extrabold text-navy-950">
                30 題 · 限時 22 分鐘 · B1–30
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                全範圍跨級衝刺模擬考
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                從 {ALL_QUIZZES.length} 題全題庫中隨機抽樣 30 題，模擬正式赴美前高強度評量。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startExam('Books 1–30 全範圍衝刺模擬考', shuffle(ALL_QUIZZES).slice(0, 30), 22)
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-400 py-2.5 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>啟動 30 題衝刺考</span>
            </button>
          </div>

          <div className="surface-card flex flex-col justify-between gap-3 rounded-2xl border-2 border-sky-500/35 p-5">
            <div className="space-y-1">
              <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold">
                10 題 · 純聽力專訓
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                ALCPT 跨冊聽力模擬
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                從全站 {ALL_LISTENING_ITEMS.length} 題真實情境聽力中隨機抽 10 題（含限聽 1 次仿考模式）。
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setListeningPool(shuffle(ALL_LISTENING_ITEMS).slice(0, 10));
                setStage('listening');
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>啟動 10 題聽力專訓</span>
            </button>
          </div>

          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 space-y-3">
            <div className="space-y-1">
              <span className="badge-danger rounded px-2 py-0.5 font-mono text-[11px] font-bold">
                錯題消滅 · {wrongPool.length} 題
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">錯題本專攻複習</h2>
              <p className="text-xs text-[var(--text-secondary)]">
                集中重測歷次錯題，答對後系統將自動移除。
              </p>
              {wrongVideoBooks.length > 0 && (
                <p className="flex flex-wrap items-center gap-x-2 text-xs text-[var(--text-secondary)]">
                  其中 {wrongVideoCount} 題來自影片課，可先重看：
                  {wrongVideoBooks.map((id) => (
                    <a
                      key={id}
                      href={`#/videos/${id}`}
                      className="inline-flex min-h-11 items-center font-bold text-[var(--accent-navy)] underline underline-offset-2"
                    >
                      Book {id}
                    </a>
                  ))}
                </p>
              )}
            </div>
            <button
              type="button"
              disabled={wrongPool.length === 0}
              onClick={() => startExam('錯題本專攻複習', shuffle(wrongPool), Math.max(5, wrongPool.length))}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-rose-600 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700 disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
            >
              <Target className="h-3.5 w-3.5" />
              <span>{wrongPool.length ? `重測錯題 (${wrongPool.length})` : '目前無錯題'}</span>
            </button>
          </div>
        </section>

        {/* Exam History */}
        {progress.examHistory.length > 0 && (
          <section className="surface-card rounded-2xl p-5 shadow-sm space-y-3">
            <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
              最近測驗紀錄（保存近 30 筆）
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {progress.examHistory.slice(0, 6).map((h) => (
                <div key={h.id} className="surface-elevated rounded-xl p-3 text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-[var(--text-primary)] truncate">{h.mode}</span>
                    <span className="font-mono text-sm font-extrabold text-[var(--accent-gold)]">
                      {h.eclEstimate}分
                    </span>
                  </div>
                  <p className="text-[var(--text-secondary)]">
                    答對 {h.correctCount}/{h.totalQuestions} · 用時 {formatTimer(h.durationSec)}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--text-muted)]">
                    {new Date(h.timestamp).toLocaleString('zh-TW')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  if (stage === 'listening') {
    return (
      <div className="mx-auto max-w-4xl space-y-4">
        <button
          type="button"
          onClick={() => setStage('lobby')}
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 min-h-9 py-2 text-xs font-bold hover:border-gold-500 cursor-pointer"
        >
          ← 返回分級題庫大廳
        </button>
        <ListeningLabPanel
          items={listeningPool}
          immersionMode={immersionMode}
          speechRate={speechRate}
          completedIds={progress.completedListeningIds}
          onCompleteListening={onCompleteListening}
          title="ALCPT 跨冊聽力專訓模擬（隨機 10 題）"
        />
      </div>
    );
  }

  if (stage === 'taking' && questions[currentIdx]) {
    const q = questions[currentIdx];
    const qTrack = getQuestionTrack(q.bookId);
    const answeredCount = Object.keys(answers).length;
    const unansweredCount = questions.length - answeredCount;
    return (
      <div className="mx-auto max-w-3xl space-y-3 sm:space-y-5">
        {confirmingSubmit && (
          <ConfirmDialog
            title="確定要交卷嗎？"
            cancelLabel="繼續作答"
            confirmLabel="確定交卷"
            onCancel={() => setConfirmingSubmit(false)}
            onConfirm={finishExam}
          >
            {unansweredCount > 0 ? (
              <p>
                還有 <strong className="text-[var(--danger-text)]">{unansweredCount}</strong> 題沒作答（共{' '}
                {questions.length} 題），未作答會算錯並收進錯題本。
              </p>
            ) : (
              <p>{questions.length} 題都已作答。</p>
            )}
            <p>交卷後不能再修改答案；確認期間仍在計時。</p>
          </ConfirmDialog>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold text-[var(--accent-gold)]">{examTitle}</p>
          <button
            type="button"
            aria-expanded={showSettings}
            onClick={() => setShowSettings((prev) => !prev)}
            className="min-h-11 rounded-lg px-2 text-xs font-bold text-[var(--accent-navy)] hover:underline sm:hidden cursor-pointer"
          >
            {showSettings ? '收起設定' : '朗讀設定'}
          </button>
          <div className={`${showSettings ? '' : 'max-sm:hidden'} flex flex-wrap items-center gap-2`}>
            <button
              type="button"
              onClick={() => setAutoPlayAudio((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 min-h-11 sm:min-h-9 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                autoPlayAudio
                  ? 'border-emerald-500/60 bg-emerald-500/15 text-[var(--success-text)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
              title="切換題目時自動朗讀題幹語音（仿 ALCPT 考場節奏）"
            >
              {autoPlayAudio ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
              <span>自動朗讀：{autoPlayAudio ? '開' : '關'}</span>
            </button>
            <button
              type="button"
              onClick={() => setHideStemTranscript((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 min-h-11 sm:min-h-9 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                hideStemTranscript
                  ? 'border-gold-500/70 bg-[var(--gold-badge-bg)] text-[var(--text-primary)]'
                  : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
              }`}
              title="隱藏題幹文字以進行純聽力盲聽，單題可隨時展開逐字稿"
            >
              {hideStemTranscript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>盲聽模式：{hideStemTranscript ? '開' : '關'}</span>
            </button>
          </div>
        </div>

        {/* 題號、計時與交卷固定在頁首下方，捲動時也看得到剩餘時間 */}
        <div className="surface-card sticky top-[var(--app-header-h,7rem)] z-20 flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 shadow-md sm:px-4 sm:py-2.5">
          <p className="font-mono text-sm font-extrabold text-[var(--text-primary)]">
            第 {currentIdx + 1} / {questions.length} 題
            <span className="ml-1 max-sm:hidden">（已答 {answeredCount} 題）</span>
          </p>
          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-sm font-extrabold ${
                secondsLeft < 60 ? 'badge-danger' : 'bg-[#0a1e3d] text-gold-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={() => setConfirmingSubmit(true)}
              className="min-h-11 rounded-lg border border-[var(--border-strong)] px-3 text-xs font-bold text-[var(--text-primary)] hover:border-gold-500 cursor-pointer"
            >
              交卷
            </button>
          </div>
        </div>

        <article
          ref={questionRef}
          className="surface-card scroll-mt-[calc(var(--app-header-h,7rem)+4.5rem)] rounded-2xl p-4 shadow-md space-y-4 sm:p-6 sm:space-y-5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                  {q.skill}
                </span>
                <span className="badge-gold rounded px-2 py-0.5 text-[11px] font-bold">
                  {TRACK_META[qTrack].labelZh}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">Book {q.bookId}</span>
                {isVideoQuiz(q) && <VideoSource bookId={q.bookId} newTab />}
                {hideStemTranscript && (
                  <button
                    type="button"
                    onClick={() => setStemRevealed((prev) => !prev)}
                    className="inline-flex items-center gap-1 rounded border border-gold-500/50 px-2 min-h-9 py-0.5 text-[11px] font-bold text-[var(--accent-gold)] hover:bg-[var(--gold-badge-bg)] cursor-pointer"
                  >
                    {stemRevealed ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                    <span>{stemRevealed ? '隱藏逐字稿' : '顯示題幹逐字稿'}</span>
                  </button>
                )}
              </div>
              {hideStemTranscript && !stemRevealed ? (
                <div className="surface-elevated rounded-xl border border-dashed border-gold-500/45 px-4 py-3 text-sm font-semibold text-[var(--text-secondary)]">
                  盲聽作答中 — 請點擊右側喇叭聆聽題目，或按上方「顯示題幹逐字稿」查看原文。
                </div>
              ) : (
                <h2 lang="en" className="text-base font-bold leading-relaxed text-[var(--text-primary)] sm:text-lg">
                  {q.stemEn}
                </h2>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakText(q.stemEn, speechRate)}
              aria-label="朗讀題目語音"
              title="模擬 ALCPT 聽力朗讀題幹"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0a1e3d] text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              <Volume2 className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-2 sm:gap-3">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`flex items-center gap-3 rounded-xl border p-3 text-left text-sm font-semibold transition sm:p-4 cursor-pointer ${
                    selected
                      ? 'border-gold-500 bg-[var(--gold-badge-bg)] text-[var(--text-primary)] ring-2 ring-gold-400/50'
                      : 'surface-elevated hover:border-[var(--border-strong)]'
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold ${
                      selected
                        ? 'bg-[#0a1e3d] text-gold-300'
                        : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span lang="en">{opt}</span>
                </button>
              );
            })}
          </div>

          {/* 題目比畫面長時，上一題／下一題固定在畫面底部 */}
          <div className="sticky bottom-0 z-10 -mx-4 -mb-4 flex items-center justify-between rounded-b-2xl border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] sm:-mx-6 sm:-mb-6 sm:px-6 sm:pt-3 sm:pb-3">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              className="min-h-11 rounded-lg border border-[var(--border-strong)] px-5 text-sm font-bold disabled:opacity-40 cursor-pointer"
            >
              上一題
            </button>
            {currentIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="min-h-11 rounded-lg bg-[#0a1e3d] px-5 text-sm font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                下一題 →
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingSubmit(true)}
                className="min-h-11 rounded-lg bg-gold-400 px-5 text-sm font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
              >
                完成並查看結果
              </button>
            )}
          </div>
        </article>

        <div className="surface-card rounded-xl p-4">
          <p className="mb-2 text-[11px] font-bold text-[var(--text-muted)]">題號快速跳轉</p>
          <div className="flex flex-wrap gap-1.5">
            {questions.map((item, idx) => {
              const isCurrent = idx === currentIdx;
              const isDone = answers[item.id] !== undefined;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 w-9 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
                    isCurrent
                      ? 'bg-gold-400 text-navy-950 ring-2 ring-[#0a1e3d]'
                      : isDone
                      ? 'bg-[#0a1e3d] text-white'
                      : 'surface-elevated text-[var(--text-muted)]'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Result & Diagnostic Report
  if (stage === 'result' && lastAttempt) {
    const reviewItems = wrongOnly
      ? questions.filter((q) => answers[q.id] !== q.correctIndex)
      : questions;

    const cx = 135;
    const cy = 105;
    const maxR = 64;
    const skills: QuizSkill[] = ['grammar', 'tense', 'vocabulary', 'context'];
    const radarCoords = skills.map((sk, i) => {
      const b = lastAttempt.skillBreakdown[sk];
      const ratio = b.total ? b.correct / b.total : 0;
      const angle = (Math.PI / 2) * i - Math.PI / 2;
      return {
        skill: sk,
        label: SKILL_LABELS[sk].split(' ')[0],
        pct: Math.round(ratio * 100),
        x: cx + Math.cos(angle) * maxR * Math.max(0.08, ratio),
        y: cy + Math.sin(angle) * maxR * Math.max(0.08, ratio),
        lx: cx + Math.cos(angle) * (maxR + 18),
        ly: cy + Math.sin(angle) * (maxR + 18),
        anchor: (i === 1 ? 'start' : i === 3 ? 'end' : 'middle') as 'start' | 'end' | 'middle',
      };
    });

    const polygonPoints = radarCoords.map((p) => `${p.x},${p.y}`).join(' ');

    return (
      <div className="space-y-6">
        {lastPlacement && (
          <section className="rounded-2xl border-2 border-gold-400 bg-gradient-to-r from-[#061327] via-[#0d2852] to-[#1a437d] p-6 text-white shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div className="space-y-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-0.5 text-xs font-extrabold text-navy-950">
                  <GraduationCap className="h-3.5 w-3.5" />
                  分級前測結果公布
                </span>
                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  建議分班：<span className="text-gold-300">{TRACK_META[lastPlacement.track].labelZh}</span>
                </h2>
                <p className="text-xs text-slate-200 sm:text-sm">
                  對應題庫：{TRACK_META[lastPlacement.track].bookRange} — {TRACK_META[lastPlacement.track].descriptionZh}
                </p>
                {lastPlacement.score >= 35 && lastPlacement.score <= 40 && (
                  <p className="rounded-lg border border-gold-300/40 bg-gold-400/15 px-3 py-1.5 text-xs text-gold-100">
                    註：35–40 分屬初級班（20–40）與儲備班（35–60）銜接重疊區，系統預設建議進入儲備班；若需加強基礎亦可先修初級班。
                  </p>
                )}
                {lastPlacement.score >= 61 && lastPlacement.score < schoolConfig.advancedCutoff && (
                  <p className="rounded-lg border border-sky-300/40 bg-sky-400/15 px-3 py-1.5 text-xs text-sky-100">
                    註：已逼近精進班門檻（{schoolConfig.advancedCutoff} 分），建議完成儲備班精熟後直接向上跨級挑戰精進班。
                  </p>
                )}
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      startExam(
                        `${TRACK_META[lastPlacement.track].labelZh}專屬練習`,
                        shuffle(TRACK_QUIZZES[lastPlacement.track]).slice(0, 20),
                        15
                      )
                    }
                    className="rounded-xl bg-gold-400 px-4 min-h-9 py-2 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
                  >
                    立即開始{TRACK_META[lastPlacement.track].labelZh}專屬題庫 →
                  </button>
                  <button
                    type="button"
                    onClick={() => setStage('lobby')}
                    className="rounded-xl border border-white/25 bg-white/10 px-4 min-h-9 py-2 text-xs font-semibold hover:bg-white/20 cursor-pointer"
                  >
                    返回三班題庫大廳
                  </button>
                </div>
              </div>
              <div className="min-w-[230px] rounded-xl border border-gold-300/35 bg-black/30 p-4 space-y-2 text-xs">
                {(['basic', 'reserve', 'advanced'] as const).map((tier) => {
                  const b = lastPlacement.breakdown[tier];
                  const p = b.total ? Math.round((b.correct / b.total) * 100) : 0;
                  return (
                    <div key={tier} className="space-y-0.5">
                      <div className="flex justify-between">
                        <span>{TRACK_META[tier].labelZh}題段</span>
                        <span className="font-mono font-bold text-gold-300">
                          {b.correct}/{b.total} ({p}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div className="h-full rounded-full bg-gold-400" style={{ width: `${p}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        <section className="rounded-2xl border border-gold-500/40 bg-gradient-to-br from-[#0a1e3d] to-[#163a6e] p-6 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="badge-gold rounded-full px-3 py-0.5 text-xs font-bold">
                {lastAttempt.mode}
              </span>
              <h1 className="text-2xl font-extrabold sm:text-3xl">
                預估 ECL 成績：<span className="text-gold-300">{lastAttempt.eclEstimate} / 100</span>
              </h1>
              <p className="text-sm text-slate-200">
                答對 <strong>{lastAttempt.correctCount}</strong> / {lastAttempt.totalQuestions} 題 ·
                耗時 {formatTimer(lastAttempt.durationSec)} · 錯題已自動收錄至錯題本
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStage('lobby')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-4 min-h-9 py-2 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>返回測驗大廳</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWrongOnly((p) => !p)}
                  className="rounded-xl border border-white/25 bg-white/10 px-4 min-h-9 py-2 text-xs font-semibold hover:bg-white/20 cursor-pointer"
                >
                  {wrongOnly ? '顯示全部題目解析' : '僅檢視答錯題目'}
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 rounded-2xl border border-gold-300/30 bg-black/25 p-4">
              <svg viewBox="0 0 270 210" className="h-44 w-56 shrink-0" role="img" aria-label="四維度弱項分析雷達圖">
                {[0.25, 0.5, 0.75, 1].map((scale) => (
                  <polygon
                    key={scale}
                    points={`${cx},${cy - maxR * scale} ${cx + maxR * scale},${cy} ${cx},${cy + maxR * scale} ${cx - maxR * scale},${cy}`}
                    fill="none"
                    stroke="rgba(226,188,91,0.28)"
                    strokeWidth="1"
                  />
                ))}
                <line x1={cx} y1={cy - maxR} x2={cx} y2={cy + maxR} stroke="rgba(255,255,255,0.2)" />
                <line x1={cx - maxR} y1={cy} x2={cx + maxR} y2={cy} stroke="rgba(255,255,255,0.2)" />
                <polygon
                  points={polygonPoints}
                  fill="rgba(226,188,91,0.35)"
                  stroke="#E2BC5B"
                  strokeWidth="2.5"
                />
                {radarCoords.map((p) => (
                  <g key={p.skill}>
                    <circle cx={p.x} cy={p.y} r="3.5" fill="#F0D788" />
                    <text
                      x={p.lx}
                      y={p.ly}
                      textAnchor={p.anchor}
                      dominantBaseline="middle"
                      fill="#E2E8F0"
                      fontSize="11"
                      fontWeight="700"
                    >
                      {p.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="space-y-2 text-xs min-w-[140px]">
                {skills.map((sk) => {
                  const b = lastAttempt.skillBreakdown[sk];
                  const p = b.total ? Math.round((b.correct / b.total) * 100) : 0;
                  return (
                    <div key={sk}>
                      <div className="flex justify-between">
                        <span className="text-slate-200">{SKILL_LABELS[sk].split(' ')[0]}</span>
                        <span className="font-mono font-bold text-gold-300">
                          {b.correct}/{b.total} ({p}%)
                        </span>
                      </div>
                      <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div className="h-full rounded-full bg-gold-400" style={{ width: `${p}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          {reviewItems.length === 0 ? (
            <div className="surface-card rounded-xl p-10 text-center text-sm font-bold text-emerald-500">
              太棒了！本次測驗全數答對，沒有錯題！
            </div>
          ) : (
            reviewItems.map((q) => {
              const picked = answers[q.id];
              const ok = picked === q.correctIndex;
              return (
                <article key={q.id} className="surface-card rounded-xl p-5 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {ok ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Book {q.bookId} · {TRACK_META[getQuestionTrack(q.bookId)].labelZh} · {q.skill}
                      </span>
                      {isVideoQuiz(q) && <VideoSource bookId={q.bookId} />}
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(q.stemEn, speechRate)}
                      aria-label="朗讀題幹"
                      className="rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p lang="en" className="text-sm font-bold text-[var(--text-primary)]">{q.stemEn}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    你的答案：
                    <strong className={ok ? 'text-[var(--success-text)]' : 'text-[var(--danger-text)]'}>
                      {picked !== undefined ? (
                        <span lang="en">
                          {String.fromCharCode(65 + picked)}. {q.options[picked]}
                        </span>
                      ) : (
                        '未作答'
                      )}
                    </strong>
                    {' · '}
                    正確答案：
                    <strong lang="en" className="text-[var(--success-text)]">
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </strong>
                  </p>
                  <div className="surface-elevated rounded-lg p-3 text-xs leading-relaxed">
                    <p lang="en">{q.explanationEn}</p>
                    {!immersionMode && <p className="mt-1 font-medium">{q.explanationZh}</p>}
                  </div>
                </article>
              );
            })
          )}
        </section>
      </div>
    );
  }

  return null;
}
