import { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  GraduationCap,
  Play,
  RotateCcw,
  Target,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ALL_BOOKS, ALL_QUIZZES } from '../data/books';
import type {
  AppProgressState,
  ExamAttempt,
  QuizQuestion,
  QuizSkill,
  SpeechRate,
} from '../types/curriculum';
import { speakText } from '../utils/speech';

interface ExamCenterViewProps {
  progress: AppProgressState;
  immersionMode: boolean;
  speechRate: SpeechRate;
  initialBookExamId?: number | null;
  onClearInitialBookExam: () => void;
  onSubmitExam: (
    attempt: ExamAttempt,
    newWrongIds: string[],
    correctedIds: string[]
  ) => void;
}

const SKILL_LABELS: Record<QuizSkill, string> = {
  grammar: '文法結構 Grammar',
  tense: '時態判讀 Tense',
  vocabulary: '軍用字彙 Vocab',
  context: '實戰語境 Context',
};

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function ExamCenterView({
  progress,
  immersionMode,
  speechRate,
  initialBookExamId,
  onClearInitialBookExam,
  onSubmitExam,
}: ExamCenterViewProps) {
  const [stage, setStage] = useState<'lobby' | 'taking' | 'result'>('lobby');
  const [examTitle, setExamTitle] = useState('');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [currentIdx, setCurrentIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [totalSeconds, setTotalSeconds] = useState(600);
  const [selectedBookId, setSelectedBookId] = useState<number>(1);
  const [lastAttempt, setLastAttempt] = useState<ExamAttempt | null>(null);
  const [wrongOnly, setWrongOnly] = useState(false);

  const startExam = (
    title: string,
    pool: QuizQuestion[],
    limitMinutes: number
  ) => {
    if (!pool.length) return;
    setExamTitle(title);
    setQuestions(pool);
    setAnswers({});
    setCurrentIdx(0);
    setTotalSeconds(limitMinutes * 60);
    setSecondsLeft(limitMinutes * 60);
    setWrongOnly(false);
    setStage('taking');
  };

  useEffect(() => {
    if (initialBookExamId) {
      const book = ALL_BOOKS.find((b) => b.id === initialBookExamId);
      if (book) {
        setSelectedBookId(book.id);
        startExam(`Book ${book.id} 單冊隨堂測驗`, book.quizzes, 8);
      }
      onClearInitialBookExam();
    }
  }, [initialBookExamId, onClearInitialBookExam]);

  const finishExam = () => {
    const skillBreakdown: Record<QuizSkill, { correct: number; total: number }> = {
      grammar: { correct: 0, total: 0 },
      tense: { correct: 0, total: 0 },
      vocabulary: { correct: 0, total: 0 },
      context: { correct: 0, total: 0 },
    };

    let correctCount = 0;
    const newWrongIds: string[] = [];
    const correctedIds: string[] = [];

    for (const q of questions) {
      skillBreakdown[q.skill].total += 1;
      const picked = answers[q.id];
      if (picked === q.correctIndex) {
        correctCount += 1;
        skillBreakdown[q.skill].correct += 1;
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

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (stage === 'lobby') {
    const wrongPool = ALL_QUIZZES.filter((q) =>
      progress.wrongQuestionIds.includes(q.id)
    );

    return (
      <div className="space-y-6">
        <section className="rounded-2xl border border-gold-500/40 bg-gradient-to-br from-[#0a1e3d] to-[#163a6e] p-6 text-white shadow-lg">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold-500/20 px-3 py-0.5 text-xs font-semibold text-gold-300">
                <GraduationCap className="h-3.5 w-3.5" />
                <span>ALCPT / ECL Simulation Center</span>
              </div>
              <h1 className="text-2xl font-extrabold sm:text-3xl">
                模擬測驗與弱項診斷中心
              </h1>
              {!immersionMode && (
                <p className="text-sm text-slate-200">
                  題庫收錄 12 冊共 <strong>{ALL_QUIZZES.length} 題</strong>標準選擇題。支援題幹美式語音朗讀、自動收錄錯題本與四維度弱項分析。
                </p>
              )}
            </div>
            <div className="rounded-xl border border-gold-300/35 bg-black/25 px-5 py-3 text-center">
              <p className="font-mono text-xs text-gold-300">錯題本待複習</p>
              <p className="font-mono text-3xl font-extrabold">{wrongPool.length}</p>
            </div>
          </div>
        </section>

        {/* 5 Exam Modes */}
        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Mode 1: Single Book */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4">
            <div className="space-y-2">
              <span className="badge-teal rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                10 題 · 限時 8 分鐘
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                指定單冊測驗
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                針對剛讀完的冊別快速檢核句型、時態與單字掌握度。
              </p>
              <select
                value={selectedBookId}
                onChange={(e) => setSelectedBookId(Number(e.target.value))}
                aria-label="選擇測驗冊別"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {ALL_BOOKS.map((b) => (
                  <option key={b.id} value={b.id}>
                    Book {b.id} — {b.titleZh}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => {
                const target = ALL_BOOKS.find((b) => b.id === selectedBookId) ?? ALL_BOOKS[0];
                startExam(`Book ${target.id} 單冊測驗`, target.quizzes, 8);
              }}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>開始測驗</span>
            </button>
          </div>

          {/* Mode 2: Level I */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4">
            <div className="space-y-2">
              <span className="badge-gold rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                20 題 · 限時 15 分鐘
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                Level I 綜合模擬（Books 1–6）
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                隨機抽測前 6 冊基礎句型、現在／過去／未來時態與基礎軍語。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startExam(
                  'Level I 綜合模擬 (B1–B6)',
                  shuffle(ALL_QUIZZES.filter((q) => q.bookId <= 6)).slice(0, 20),
                  15
                )
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>啟動 Level I 模擬考</span>
            </button>
          </div>

          {/* Mode 3: Level II */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4">
            <div className="space-y-2">
              <span className="badge-gold rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                20 題 · 限時 15 分鐘
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                Level II 綜合模擬（Books 7–12）
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                高強度涵蓋比較級、過去進行式、現在完成式、關係子句與條件句。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startExam(
                  'Level II 綜合模擬 (B7–B12)',
                  shuffle(ALL_QUIZZES.filter((q) => q.bookId >= 7)).slice(0, 20),
                  15
                )
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>啟動 Level II 模擬考</span>
            </button>
          </div>

          {/* Mode 4: Full Mock */}
          <div className="surface-card flex flex-col justify-between rounded-2xl border-2 border-gold-500/50 p-5 shadow-sm space-y-4 md:col-span-2 lg:col-span-2">
            <div className="space-y-2">
              <span className="rounded bg-gold-400 px-2 py-0.5 font-mono text-[10px] font-extrabold text-navy-950">
                30 題 · 限時 22 分鐘 · 推薦實戰
              </span>
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                ECL / ALCPT 全範圍計時衝刺考（Books 1–12）
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                模擬真實赴美受訓分班考節奏，跨 12 冊隨機抽樣 30 題，完賽即刻產生預估 ECL 成績與四維度弱項分析。
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                startExam('Book 1–12 全範圍計時衝刺考', shuffle(ALL_QUIZZES).slice(0, 30), 22)
              }
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-400 py-2.5 text-sm font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer sm:w-auto sm:px-6"
            >
              <Award className="h-4 w-4" />
              <span>開始 30 題全真模擬</span>
            </button>
          </div>

          {/* Mode 5: Wrong Book */}
          <div className="surface-card flex flex-col justify-between rounded-2xl p-5 shadow-sm space-y-4">
            <div className="space-y-2">
              <span className="badge-danger rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                錯題本專攻 · {wrongPool.length} 題
              </span>
              <h2 className="text-base font-extrabold text-[var(--text-primary)]">
                錯題消滅複習
              </h2>
              <p className="text-xs text-[var(--text-secondary)]">
                重測歷次答錯的題目，答對後系統將自動將該題移出錯題本。
              </p>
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
                  <p className="font-mono text-[10px] text-[var(--text-muted)]">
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

  if (stage === 'taking' && questions[currentIdx]) {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;
    return (
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Top Bar */}
        <div className="surface-card flex flex-wrap items-center justify-between gap-3 rounded-xl p-4">
          <div>
            <p className="text-xs font-bold text-[var(--accent-gold)]">{examTitle}</p>
            <p className="font-mono text-sm font-extrabold text-[var(--text-primary)]">
              第 {currentIdx + 1} / {questions.length} 題（已答 {answeredCount} 題）
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-sm font-extrabold ${
                secondsLeft < 60 ? 'badge-danger' : 'bg-[#0a1e3d] text-gold-300'
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTimer(secondsLeft)}
            </span>
            <button
              type="button"
              onClick={finishExam}
              className="rounded-lg bg-gold-400 px-3.5 py-1.5 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
            >
              立即交卷
            </button>
          </div>
        </div>

        {/* Question Card */}
        <article className="surface-card rounded-2xl p-6 shadow-md space-y-5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                  {q.skill}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">Book {q.bookId}</span>
              </div>
              <h2 className="text-lg font-bold leading-relaxed text-[var(--text-primary)] sm:text-xl">
                {q.stemEn}
              </h2>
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

          <div className="grid gap-3">
            {q.options.map((opt, idx) => {
              const selected = answers[q.id] === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left text-sm font-semibold transition cursor-pointer ${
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
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
              className="rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              上一題
            </button>
            {currentIdx + 1 < questions.length ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((prev) => prev + 1)}
                className="rounded-lg bg-[#0a1e3d] px-4 py-2 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                下一題 →
              </button>
            ) : (
              <button
                type="button"
                onClick={finishExam}
                className="rounded-lg bg-gold-400 px-5 py-2 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
              >
                完成並查看 ECL 報告
              </button>
            )}
          </div>
        </article>

        {/* Jump Grid */}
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
                  className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition cursor-pointer ${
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
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-4 py-2 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>返回測驗大廳</span>
                </button>
                <button
                  type="button"
                  onClick={() => setWrongOnly((p) => !p)}
                  className="rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold hover:bg-white/20 cursor-pointer"
                >
                  {wrongOnly ? '顯示全部題目解析' : '僅檢視答錯題目'}
                </button>
              </div>
            </div>

            {/* 4-Dimension SVG Radar Chart */}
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
                  const pct = b.total ? Math.round((b.correct / b.total) * 100) : 0;
                  return (
                    <div key={sk}>
                      <div className="flex justify-between">
                        <span className="text-slate-200">{SKILL_LABELS[sk].split(' ')[0]}</span>
                        <span className="font-mono font-bold text-gold-300">
                          {b.correct}/{b.total} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-0.5 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                        <div className="h-full rounded-full bg-gold-400" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Question Review */}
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
                    <div className="flex items-center gap-2">
                      {ok ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                      ) : (
                        <XCircle className="h-5 w-5 shrink-0 text-rose-500" />
                      )}
                      <span className="font-mono text-xs text-[var(--text-muted)]">
                        Book {q.bookId} · {q.skill}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(q.stemEn, speechRate)}
                      aria-label="朗讀題幹"
                      className="rounded p-1.5 text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">{q.stemEn}</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    你的答案：
                    <strong className={ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}>
                      {picked !== undefined
                        ? `${String.fromCharCode(65 + picked)}. ${q.options[picked]}`
                        : '未作答'}
                    </strong>
                    {' · '}
                    正確答案：
                    <strong className="text-emerald-600 dark:text-emerald-400">
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </strong>
                  </p>
                  <div className="surface-elevated rounded-lg p-3 text-xs leading-relaxed">
                    <p>{q.explanationEn}</p>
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
