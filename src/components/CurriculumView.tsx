import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Anchor,
  BookOpen,
  BookOpenText,
  CirclePlay,
  CheckCircle2,
  Circle,
  Eye,
  GraduationCap,
  Headphones,
  MessageSquare,
  PenLine,
  Play,
  Square,
  Volume2,
} from 'lucide-react';
import {
  ALL_ADVANCED_BOOKS,
  ALL_BOOKS,
  LEVEL_I_BOOKS,
  LEVEL_II_BOOKS,
  LEVEL_III_BOOKS,
  LEVEL_IV_BOOKS,
  LEVEL_V_BOOKS,
  getAdvancedBookById,
  getAdvancedUpgrade,
  getBookById,
  getBookEnrichment,
} from '../data/books';
import { VIDEO_BOOKS } from '../data/bookIndex';
import { bookTranscriptPath, getPublishedVideo } from '../data/videos';
import type { AppProgressState, SpeechRate } from '../types/curriculum';
import { speakDialogue, speakText, stopSpeaking, vocabParts } from '../utils/speech';
import { GrammarDrillsPanel } from './GrammarDrillsPanel';
import { ListeningLabPanel } from './ListeningLabPanel';
import { ReadingPassagePanel } from './ReadingPassagePanel';
import { VideoLessonPanel } from './VideoLessonPanel';

interface CurriculumViewProps {
  bookId: number;
  lessonNumber: 1 | 2 | 3 | 4;
  progress: AppProgressState;
  immersionMode: boolean;
  speechRate: SpeechRate;
  onSelectBookLesson: (bookId: number, lessonNumber: 1 | 2 | 3 | 4) => void;
  onToggleLessonDone: (lessonId: string) => void;
  onCompleteReading: (readingId: string) => void;
  onCompleteListening: (listeningId: string) => void;
  onCompleteDrill: (drillId: string) => void;
  onCompleteVideo: (videoId: string) => void;
  onSubmitVideoQuiz: (wrongIds: string[], correctIds: string[]) => void;
  onStartBookExam: (bookId: number) => void;
}

type BookTab =
  | 'lessons'
  | 'video'
  | 'reading'
  | 'listening'
  | 'drills'
  | 'dialogue'
  | 'vocab'
  | 'quiz';

export function CurriculumView({
  bookId,
  lessonNumber,
  progress,
  immersionMode,
  speechRate,
  onSelectBookLesson,
  onToggleLessonDone,
  onCompleteReading,
  onCompleteListening,
  onCompleteDrill,
  onCompleteVideo,
  onSubmitVideoQuiz,
  onStartBookExam,
}: CurriculumViewProps) {
  const [activeTab, setActiveTab] = useState<BookTab>('lessons');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [playingTurn, setPlayingTurn] = useState<number | null>(null);
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  const advBook = bookId >= 13 ? getAdvancedBookById(bookId) : undefined;
  const advUpgrade = advBook ? getAdvancedUpgrade(bookId) : undefined;
  const basicBook = !advBook ? getBookById(bookId) : undefined;
  const enrichment = getBookEnrichment(bookId);
  const videoUnit = getPublishedVideo(bookId);

  const lessons = basicBook ? basicBook.lessons : advUpgrade?.lessons ?? [];
  const currentLesson =
    lessons.find((l) => l.lessonNumber === lessonNumber) ?? lessons[0];

  const dialogueTitle = basicBook
    ? basicBook.dialogueTitle
    : advUpgrade?.dialogueTitle ?? '';
  const dialogueSettingZh = basicBook
    ? basicBook.dialogueSettingZh
    : advUpgrade?.dialogueSettingZh ?? '';
  const dialogueTurns = basicBook
    ? basicBook.dialogue
    : advUpgrade?.dialogue ?? [];

  const activeBook = advBook ?? basicBook!;
  const activeVocab = advBook
    ? [...advBook.vocabulary, ...(advUpgrade?.extraVocab ?? [])]
    : basicBook!.vocabulary;
  const activeQuizzes = activeBook.quizzes;
  const activePatterns = currentLesson
    ? currentLesson.patterns
    : advBook?.patterns ?? [];

  useEffect(() => {
    setRevealedIds({});
    setQuickAnswers({});
    // 換到沒有影片的冊別時，影片分頁會消失
    if (!getPublishedVideo(bookId)) setActiveTab((tab) => (tab === 'video' ? 'lessons' : tab));
    stopSpeaking();
    setPlayingTurn(null);
  }, [bookId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const showZh = (id: string) => !immersionMode || Boolean(revealedIds[id]);

  const handlePlayDialogue = () => {
    if (!dialogueTurns.length) return;
    if (playingTurn !== null) {
      stopSpeaking();
      setPlayingTurn(null);
      return;
    }
    speakDialogue(dialogueTurns, speechRate, (idx) => setPlayingTurn(idx));
  };

  const countDoneLessons = (bId: number) => {
    if (bId <= 12) {
      return getBookById(bId).lessons.filter((l) =>
        progress.completedLessons.includes(l.id)
      ).length;
    }
    const up = getAdvancedUpgrade(bId);
    if (!up) return 0;
    return up.lessons.filter((l) => progress.completedLessons.includes(l.id)).length;
  };

  const sidebarGroups = [
    {
      label: '初級班 · Level I (B1–6)',
      items: LEVEL_I_BOOKS.map((b) => ({
        id: b.id,
        title: b.titleZh.split('、')[0],
        done: countDoneLessons(b.id),
      })),
    },
    {
      label: '初級班 · Level II (B7–12)',
      items: LEVEL_II_BOOKS.map((b) => ({
        id: b.id,
        title: b.titleZh.split('、')[0],
        done: countDoneLessons(b.id),
      })),
    },
    {
      label: '儲備班 · Level III (B13–18)',
      items: LEVEL_III_BOOKS.map((b) => ({
        id: b.id,
        title: b.titleZh.split('、')[0],
        done: countDoneLessons(b.id),
      })),
    },
    {
      label: '精進班 · Level IV (B19–24)',
      items: LEVEL_IV_BOOKS.map((b) => ({
        id: b.id,
        title: b.titleZh.split('、')[0],
        done: countDoneLessons(b.id),
      })),
    },
    {
      label: '精進班 · Level V (B25–30)',
      items: LEVEL_V_BOOKS.map((b) => ({
        id: b.id,
        title: b.titleZh.split('、')[0],
        done: countDoneLessons(b.id),
      })),
    },
  ];

  const isLessonDone = currentLesson
    ? progress.completedLessons.includes(currentLesson.id)
    : false;

  const tabs: Array<{ id: BookTab; label: string; icon: typeof BookOpen }> = [
    { id: 'lessons', label: `核心課程 (L1–L4)`, icon: BookOpen },
    ...(videoUnit ? [{ id: 'video' as BookTab, label: '影片課', icon: CirclePlay }] : []),
    { id: 'reading', label: '閱讀課文', icon: BookOpenText },
    {
      id: 'listening',
      label: `ALCPT 聽力 (${enrichment?.listening.length ?? 0})`,
      icon: Headphones,
    },
    {
      id: 'drills',
      label: `互動操練 (${enrichment?.drills.length ?? 0})`,
      icon: PenLine,
    },
    { id: 'dialogue', label: `情境對話 (${dialogueTurns.length})`, icon: MessageSquare },
    { id: 'vocab', label: `軍詞與片語 (${activeVocab.length})`, icon: Anchor },
    { id: 'quiz', label: `隨堂檢核 (${activeQuizzes.length})`, icon: GraduationCap },
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[265px_minmax(0,1fr)]">
      {/* Desktop Book Sidebar (Books 1–30) */}
      <aside className="hidden lg:block">
        <div className="surface-card sticky top-[124px] max-h-[calc(100vh-144px)] overflow-y-auto rounded-xl p-3 scroller space-y-4">
          {sidebarGroups.map((group) => (
            <div key={group.label}>
              <p className="px-2 pb-1.5 font-mono text-[11px] font-bold tracking-wider text-[var(--accent-gold)] uppercase">
                {group.label}
              </p>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const active = item.id === bookId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        onSelectBookLesson(item.id, 1);
                        setActiveTab('lessons');
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-2.5 min-h-9 py-2 text-left text-xs transition cursor-pointer ${
                        active
                          ? 'bg-[#0a1e3d] text-white font-bold ring-1 ring-gold-400/60'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span className="truncate">
                        <span
                          className={`font-mono mr-1.5 ${
                            active ? 'text-gold-300' : 'text-[var(--accent-gold)]'
                          }`}
                        >
                          B{String(item.id).padStart(2, '0')}
                        </span>
                        {item.title}
                      </span>
                      <span
                        className={`ml-1 shrink-0 font-mono text-[11px] ${
                          item.done === 4
                            ? 'text-emerald-400 font-bold'
                            : active
                            ? 'text-slate-300'
                            : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {item.done}/4
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Book Workspace */}
      <div className="min-w-0 space-y-5">
        {/* Mobile Book Selector */}
        <div className="lg:hidden">
          <label
            htmlFor="mobile-book-select"
            className="mb-1 block text-xs font-bold text-[var(--text-secondary)]"
          >
            切換冊別（Books 1–30）
          </label>
          <select
            id="mobile-book-select"
            value={activeBook.id}
            onChange={(e) => {
              onSelectBookLesson(Number(e.target.value), 1);
              setActiveTab('lessons');
            }}
            className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-sm font-bold text-[var(--text-primary)]"
          >
            <optgroup label="初級班（Books 1–12）">
              {ALL_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id}（Level {b.level}）— {b.titleZh}
                </option>
              ))}
            </optgroup>
            <optgroup label="儲備班／精進班（Books 13–30）">
              {ALL_ADVANCED_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id}（{b.track === 'reserve' ? '儲備班' : b.level === 5 ? '精進班 L5' : '精進班 L4'}）— {b.titleZh}
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        {/* Book Header Card */}
        <section className="rounded-2xl border border-gold-500/40 bg-gradient-to-r from-[#0a1e3d] to-[#163766] p-5 text-white shadow-md sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-gold-400 px-2 py-0.5 font-mono text-xs font-extrabold text-navy-950">
                  BOOK {String(activeBook.id).padStart(2, '0')}
                </span>
                <span className="rounded-md border border-white/20 bg-white/10 px-2 py-0.5 text-xs font-semibold text-gold-300">
                  {advBook
                    ? advBook.track === 'reserve'
                      ? '儲備班 · Level III'
                      : advBook.level === 5
                      ? '精進班 · Level V'
                      : '精進班 · Level IV'
                    : `初級班 · Level ${activeBook.level}`}
                </span>
                <span className="rounded-md border border-gold-300/40 bg-gold-500/15 px-2 py-0.5 font-mono text-xs text-gold-200">
                  ECL Target {activeBook.eclTarget}
                </span>
              </div>
              <h1 lang="en" className="text-xl font-extrabold sm:text-2xl">{activeBook.titleEn}</h1>
              {!immersionMode && (
                <p className="text-sm font-medium text-gold-200">{activeBook.titleZh}</p>
              )}
              <p className="text-xs font-medium text-slate-200">
                核心時態與結構：<span className="text-white font-semibold">{activeBook.primaryTense}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => onStartBookExam(activeBook.id)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-gold-400 px-4 min-h-9 py-2 text-xs font-bold text-navy-950 hover:bg-gold-300 cursor-pointer"
            >
              <GraduationCap className="h-4 w-4" />
              <span>本冊計時測驗 ({activeQuizzes.length}題)</span>
            </button>
          </div>

          {!immersionMode && (
            <div className="mt-4 grid gap-3 border-t border-white/15 pt-4 text-xs leading-relaxed text-slate-200 sm:grid-cols-2">
              <p>
                <strong className="text-gold-300">課程重點：</strong>
                {activeBook.themeSummaryZh}
              </p>
              <p className="flex items-start gap-1.5">
                <Anchor className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-300" />
                <span>
                  <strong className="text-gold-300">海軍／受訓備註：</strong>
                  {activeBook.navyNoteZh}
                </span>
              </p>
            </div>
          )}
        </section>

        {VIDEO_BOOKS.length > 0 && !videoUnit && (
          <p className="surface-elevated rounded-xl px-4 py-3 text-xs font-semibold text-[var(--text-secondary)]">
            Book {activeBook.id} 影片尚未上線，可先用課文、聽力與操練學習。
          </p>
        )}

        {/* 7 Unified Sub-tabs inside every Book 1–30 */}
        <div
          role="tablist"
          aria-label="分冊學習分頁"
          className="surface-card flex gap-1.5 overflow-x-auto rounded-xl p-1.5 scroller"
        >
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              onClick={() => {
                stopSpeaking();
                setPlayingTurn(null);
                setActiveTab(id);
              }}
              className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-3 min-h-9 py-2 text-xs font-bold transition cursor-pointer ${
                activeTab === id
                  ? 'bg-[#0a1e3d] text-gold-300 shadow-sm'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        {/* TAB 1: Lessons & Sentence Patterns */}
        {activeTab === 'lessons' && (
          <div className="space-y-5">
            {lessons.length > 0 && (
              <div className="grid gap-2.5 sm:grid-cols-2 xl:grid-cols-4">
                {lessons.map((lesson) => {
                  const done = progress.completedLessons.includes(lesson.id);
                  const selected = lesson.lessonNumber === lessonNumber;
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onSelectBookLesson(activeBook.id, lesson.lessonNumber)}
                      className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                        selected
                          ? 'border-gold-500 bg-[var(--gold-badge-bg)] shadow-sm'
                          : 'surface-card hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-extrabold text-[var(--accent-gold)]">
                          LESSON {lesson.lessonNumber}
                        </span>
                        {done ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Circle className="h-4 w-4 text-[var(--text-muted)]" />
                        )}
                      </div>
                      <p lang="en" className="mt-1 text-xs font-bold text-[var(--text-primary)] line-clamp-1">
                        {lesson.titleEn}
                      </p>
                      {!immersionMode && (
                        <p className="mt-0.5 text-[11px] text-[var(--text-secondary)] line-clamp-1">
                          {lesson.titleZh}
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            <article className="surface-card rounded-2xl p-5 shadow-sm sm:p-6 space-y-5">
              {currentLesson && (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
                    <div>
                      <span className="badge-gold rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
                        Book {activeBook.id} · Lesson {currentLesson.lessonNumber}
                      </span>
                      <h2 lang="en" className="mt-2 text-xl font-extrabold text-[var(--text-primary)]">
                        {currentLesson.titleEn}
                      </h2>
                      {showZh(currentLesson.id) && (
                        <p className="mt-0.5 text-sm font-semibold text-[var(--text-secondary)]">
                          {currentLesson.titleZh} — {currentLesson.focusZh}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleLessonDone(currentLesson.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 min-h-9 py-2 text-xs font-bold transition cursor-pointer ${
                        isLessonDone
                          ? 'badge-success'
                          : 'border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-gold-500'
                      }`}
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      <span>{isLessonDone ? '已完成本課' : '標記本課完成'}</span>
                    </button>
                  </div>

                  <div className="surface-elevated rounded-xl p-4">
                    <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
                      DLIELC Lesson Objectives
                    </p>
                    <ul lang="en" className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--text-primary)] sm:text-sm">
                      {currentLesson.objectivesEn.map((obj, idx) => (
                        <li key={idx}>{obj}</li>
                      ))}
                    </ul>
                  </div>
                </>
              )}

              <div className="space-y-5">
                {activePatterns.map((pattern) => {
                  const zhVisible = showZh(pattern.id);
                  return (
                    <div
                      key={pattern.id}
                      className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 sm:p-5 space-y-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-semibold">
                            {pattern.tenseTag}
                          </span>
                          <h3 lang="en" className="mt-1.5 text-base font-extrabold text-[var(--text-primary)]">
                            {pattern.titleEn}
                          </h3>
                          {zhVisible && (
                            <p className="text-xs font-semibold text-[var(--text-secondary)]">
                              {pattern.titleZh}
                            </p>
                          )}
                        </div>
                        {immersionMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(pattern.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-gold-500/50 px-2.5 min-h-9 py-1 text-[11px] font-semibold text-[var(--accent-gold)] cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{zhVisible ? '隱藏中文' : '偷看解析'}</span>
                          </button>
                        )}
                      </div>

                      <div lang="en" className="rounded-lg border border-gold-500/30 bg-[#0a1e3d] px-4 py-2.5 font-mono text-xs font-semibold text-gold-300 sm:text-sm">
                        {pattern.formula}
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          { label: '肯定句 Affirmative (+)', text: pattern.affirmative },
                          { label: '否定句 Negative (−)', text: pattern.negative },
                          { label: '疑問句 Question (?)', text: pattern.question },
                          { label: '簡答／回應 Response', text: pattern.shortAnswer },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="surface-elevated flex items-start justify-between gap-2 rounded-lg p-3"
                          >
                            <div className="min-w-0">
                              <p className="text-[11px] font-bold text-[var(--text-muted)]">
                                {row.label}
                              </p>
                              <p lang="en" className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                                {row.text}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => speakText(row.text, speechRate)}
                              aria-label={`朗讀例句：${row.text}`}
                              className="shrink-0 rounded-md inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-surface)] cursor-pointer"
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                          </div>
                        ))}
                      </div>

                      {zhVisible && (
                        <div className="grid gap-3 md:grid-cols-2">
                          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-xs leading-relaxed text-[var(--text-primary)]">
                            <p className="mb-1 font-bold text-[var(--accent-navy)]">
                              文法與語境精解
                            </p>
                            <p>{pattern.explanationZh}</p>
                          </div>
                          <div className="badge-danger rounded-lg p-3 text-xs leading-relaxed">
                            <p className="mb-1 flex items-center gap-1.5 font-bold">
                              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                              <span>中式英文陷阱提醒（ALCPT 易錯點）</span>
                            </p>
                            <p>{pattern.pitfallZh}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          </div>
        )}

        {activeTab === 'video' && videoUnit && (
          <VideoLessonPanel
            key={videoUnit.id}
            unit={videoUnit}
            transcriptPath={bookTranscriptPath(videoUnit.bookId)}
            completed={progress.completedVideos.includes(videoUnit.id)}
            immersionMode={immersionMode}
            onComplete={onCompleteVideo}
            onSubmitQuiz={onSubmitVideoQuiz}
          />
        )}

        {/* TAB 2: Reading Passage */}
        {activeTab === 'reading' && enrichment && (
          <ReadingPassagePanel
            reading={enrichment.reading}
            immersionMode={immersionMode}
            speechRate={speechRate}
            isCompleted={progress.completedReadings.includes(enrichment.reading.id)}
            onCompleteReading={onCompleteReading}
          />
        )}

        {/* TAB 3: ALCPT Listening Lab */}
        {activeTab === 'listening' && enrichment && (
          <ListeningLabPanel
            items={enrichment.listening}
            immersionMode={immersionMode}
            speechRate={speechRate}
            completedIds={progress.completedListeningIds}
            onCompleteListening={onCompleteListening}
            title={`Book ${activeBook.id} ALCPT 實戰聽力專訓`}
          />
        )}

        {/* TAB 4: Interactive Grammar Drills */}
        {activeTab === 'drills' && enrichment && (
          <GrammarDrillsPanel
            drills={enrichment.drills}
            immersionMode={immersionMode}
            completedIds={progress.completedDrillIds}
            onCompleteDrill={onCompleteDrill}
          />
        )}

        {/* TAB 5: Scenario Dialogue Theater */}
        {activeTab === 'dialogue' && dialogueTurns.length > 0 && (
          <section className="surface-card rounded-2xl p-5 shadow-sm sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div>
                <h2 lang="en" className="text-lg font-extrabold text-[var(--text-primary)]">
                  {dialogueTitle}
                </h2>
                {!immersionMode && (
                  <p className="text-xs text-[var(--text-secondary)]">
                    情境設定：{dialogueSettingZh}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={handlePlayDialogue}
                className={`inline-flex items-center gap-2 rounded-xl px-4 min-h-9 py-2 text-xs font-bold transition cursor-pointer ${
                  playingTurn !== null
                    ? 'bg-rose-600 text-white hover:bg-rose-700'
                    : 'bg-[#0a1e3d] text-gold-300 hover:bg-[#143566]'
                }`}
              >
                {playingTurn !== null ? (
                  <>
                    <Square className="h-3.5 w-3.5 fill-current" />
                    <span>停止播放</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>整段連續朗讀（en-US）</span>
                  </>
                )}
              </button>
            </div>

            <div className="space-y-3">
              {dialogueTurns.map((turn, idx) => {
                const isSpeaking = playingTurn === idx;
                const turnKey = `${activeBook.id}-d-${idx}`;
                const zhVisible = showZh(turnKey);
                return (
                  <div
                    key={turnKey}
                    className={`rounded-xl border p-4 transition ${
                      isSpeaking
                        ? 'border-gold-500 bg-[var(--gold-badge-bg)] shadow-md'
                        : 'surface-elevated'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-xs text-[var(--accent-navy)]">
                            {turn.speaker}
                          </span>
                          {zhVisible && (
                            <span className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                              {turn.roleZh}
                            </span>
                          )}
                        </div>
                        <p lang="en" className="text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                          {turn.lineEn}
                        </p>
                        {zhVisible && (
                          <p className="text-xs text-[var(--text-secondary)]">{turn.lineZh}</p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {immersionMode && (
                          <button
                            type="button"
                            onClick={() => toggleReveal(turnKey)}
                            aria-label="顯示或隱藏此句中文"
                            className="rounded-md inline-flex h-9 w-9 items-center justify-center text-[var(--accent-gold)] hover:bg-[var(--bg-surface)] cursor-pointer"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => speakText(turn.lineEn, speechRate)}
                          aria-label={`朗讀：${turn.lineEn}`}
                          className="rounded-md inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-surface)] cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* TAB 6: Vocabulary + Idioms & Word Family Cards */}
        {activeTab === 'vocab' && (
          <div className="space-y-6">
            <section className="grid gap-3 sm:grid-cols-2">
              {activeVocab.map((item) => {
                const zhVisible = showZh(item.id);
                const srs = progress.vocabProgress[item.id]?.status ?? 'new';
                return (
                  <div
                    key={item.id}
                    className="surface-card flex flex-col gap-2 rounded-xl p-4 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span lang="en" className="text-base font-extrabold text-[var(--text-primary)]">
                            {item.word}
                          </span>
                          <span className="font-mono text-xs text-[var(--text-muted)]">
                            {item.pos}
                          </span>
                          {item.isNavySpecial && (
                            <span className="badge-gold inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] font-bold">
                              <Anchor className="h-2.5 w-2.5" />
                              海軍
                            </span>
                          )}
                          <span
                            className={`rounded px-1.5 py-0.5 text-[11px] font-bold ${
                              srs === 'mastered'
                                ? 'badge-success'
                                : srs === 'learning'
                                ? 'badge-teal'
                                : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                            }`}
                          >
                            {srs === 'mastered' ? '精通' : srs === 'learning' ? '複習中' : '新詞'}
                          </span>
                        </div>
                        <p className="font-mono text-xs text-[var(--accent-gold)]">
                          {item.ipa} · L{item.lessonNumber}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {zhVisible && (
                          <button
                            type="button"
                            onClick={() => speakText(vocabParts(item, true), speechRate)}
                            aria-label={`中英對照朗讀 ${item.word}`}
                            className="inline-flex h-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] px-2 text-[11px] font-bold text-[var(--accent-navy)] cursor-pointer"
                          >
                            中英
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => speakText(vocabParts(item), speechRate)}
                          aria-label={`朗讀單字與例句 ${item.word}`}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[var(--accent-navy)] hover:border-gold-500 cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {zhVisible ? (
                      <p className="text-sm font-bold text-[var(--accent-navy)]">{item.meaningZh}</p>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <p lang="en" className="text-xs italic text-[var(--text-secondary)]">
                          {item.definitionEn}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleReveal(item.id)}
                          className="shrink-0 text-[11px] font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer"
                        >
                          看中文
                        </button>
                      </div>
                    )}

                    <div lang="en" className="flex flex-wrap gap-1.5">
                      {item.collocations.map((col) => (
                        <span
                          key={col}
                          className="rounded bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                        >
                          {col}
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto border-t border-[var(--border-subtle)] pt-2 text-xs">
                      <p lang="en" className="font-medium text-[var(--text-primary)]">{item.exampleEn}</p>
                      {zhVisible && (
                        <p className="mt-0.5 text-[var(--text-secondary)]">{item.exampleZh}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </section>

            {/* Idioms & Word Family Cards */}
            {enrichment && enrichment.idioms.length > 0 && (
              <section className="space-y-3">
                <h3 className="text-base font-extrabold text-[var(--text-primary)]">
                  本冊軍用片語、同義詞與詞族拓展（{enrichment.idioms.length} 組）
                </h3>
                <div className="grid gap-3 md:grid-cols-2">
                  {enrichment.idioms.map((idCard) => (
                    <article
                      key={idCard.id}
                      className="surface-card rounded-xl border-l-4 border-l-gold-500 p-4 shadow-sm space-y-2"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p lang="en" className="text-sm font-extrabold text-[var(--accent-navy)]">
                            {idCard.phrase}
                          </p>
                          {!immersionMode && (
                            <p className="text-xs font-bold text-[var(--accent-gold)]">
                              {idCard.meaningZh}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => 
                            speakText(
                              [{ text: idCard.phrase, gapMs: 450 }, { text: idCard.exampleEn }],
                              speechRate
                            )
                          }
                          aria-label={`朗讀片語 ${idCard.phrase}`}
                          className="rounded inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-elevated)] cursor-pointer"
                        >
                          <Volume2 className="h-4 w-4" />
                        </button>
                      </div>
                      <div className="flex flex-wrap gap-1.5 text-[11px]">
                        <span className="badge-teal rounded px-2 py-0.5">
                          同義：<span lang="en">{idCard.synonyms.join(' / ')}</span>
                        </span>
                        <span className="surface-elevated rounded px-2 py-0.5 font-mono">
                          詞族：<span lang="en">{idCard.wordFamily.join(' · ')}</span>
                        </span>
                      </div>
                      <div className="text-xs pt-1 border-t border-[var(--border-subtle)]">
                        <p lang="en" className="font-medium text-[var(--text-primary)]">{idCard.exampleEn}</p>
                        {!immersionMode && (
                          <p className="mt-0.5 text-[var(--text-secondary)]">{idCard.exampleZh}</p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}

        {/* TAB 7: Book Quick Quiz Preview */}
        {activeTab === 'quiz' && (
          <section className="space-y-4">
            <div className="surface-elevated flex flex-wrap items-center justify-between gap-3 rounded-xl p-4">
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                即時單題練習模式（若需計時模擬、自動收錄錯題本與 ECL 弱項分析，請點右側按鈕）
              </p>
              <button
                type="button"
                onClick={() => onStartBookExam(activeBook.id)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0a1e3d] px-3.5 min-h-9 py-2 text-xs font-bold text-gold-300 hover:bg-[#143566] cursor-pointer"
              >
                <GraduationCap className="h-4 w-4" />
                <span>正式計時模擬考</span>
              </button>
            </div>

            {activeQuizzes.map((q, idx) => {
              const picked = quickAnswers[q.id];
              const answered = picked !== undefined;
              const isCorrect = picked === q.correctIndex;
              return (
                <div key={q.id} className="surface-card rounded-xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                        Q{idx + 1} · {q.skill}
                      </span>
                      <p lang="en" className="text-sm font-bold leading-relaxed text-[var(--text-primary)] sm:text-base">
                        {q.stemEn}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakText(q.stemEn, speechRate)}
                      aria-label={`朗讀題目 ${idx + 1}`}
                      className="shrink-0 rounded-lg bg-[var(--bg-elevated)] p-2 text-[var(--accent-navy)] cursor-pointer"
                    >
                      <Volume2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="grid gap-2 sm:grid-cols-2">
                    {q.options.map((opt, optIdx) => {
                      let style = 'surface-elevated hover:border-gold-500';
                      if (answered) {
                        if (optIdx === q.correctIndex) {
                          style = 'badge-success font-bold ring-1 ring-emerald-500/50';
                        } else if (optIdx === picked) {
                          style = 'badge-danger font-bold ring-1 ring-rose-500/50';
                        }
                      }
                      return (
                        <button
                          key={optIdx}
                          type="button"
                          onClick={() =>
                            setQuickAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`rounded-lg px-3.5 py-2.5 text-left text-xs font-medium transition sm:text-sm cursor-pointer ${style}`}
                        >
                          <span className="mr-2 font-mono font-bold">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span lang="en">{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <div
                      className={`rounded-lg p-3 text-xs leading-relaxed ${
                        isCorrect ? 'badge-success' : 'badge-danger'
                      }`}
                    >
                      <p className="font-bold">
                        {isCorrect
                          ? '答對了！'
                          : `答錯了，正確答案為 ${String.fromCharCode(65 + q.correctIndex)}。`}
                      </p>
                      <p lang="en" className="mt-1">{q.explanationEn}</p>
                      {!immersionMode && <p className="mt-1">{q.explanationZh}</p>}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}
