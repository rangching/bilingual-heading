import { Suspense, useEffect, useRef, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { Header } from './components/Header';
import { PageErrorBoundary } from './components/PageErrorBoundary';
import { StudentCheckInDialog } from './components/StudentCheckInDialog';
import { DEFAULT_SCHOOL_CONFIG } from './data/schoolConfig';
import { SITE_NAME, SITE_NAME_EN } from './data/site';
import { clearAlcptHistory } from './lib/alcpt';
import {
  clearLocalStudentRecords,
  fetchPublicSchoolConfig,
  loadStudentIdentity,
  submitExamToCloud,
  syncStudentProgress,
} from './services/cloudSync';
import type {
  CloudSyncStatus,
  SchoolPublicConfig,
  StudentIdentity,
} from './types/analytics';
import type {
  AppProgressState,
  AppView,
  ExamAttempt,
  PlacementBreakdown,
  SpeechRate,
  SrsStatus,
  TrackTier,
} from './types/curriculum';
import { lazyPage } from './utils/lazyPage';
import { pageTitle, parseHash, scrollToTop, toHash, type LessonNumber, type Route } from './utils/route';
import { HAS_AUDIO, preloadAudioManifest, stopSpeaking } from './utils/speech';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  markDrillDone,
  markListeningDone,
  markReadingDone,
  markVideoDone,
  recordExamResult,
  savePlacementResult,
  saveProgress,
  toggleLessonDone,
  updateVocabSrs,
  updateWrongQuestions,
} from './utils/storage';
import { useColorScheme } from './utils/theme';
import { clearAllWatch } from './utils/videoWatch';

// 首頁以外的頁面與教材在需要時才下載
const CurriculumView = lazyPage(() =>
  import('./components/CurriculumView').then((m) => ({ default: m.CurriculumView }))
);
const VideoLibraryView = lazyPage(() =>
  import('./components/VideoLibraryView').then((m) => ({ default: m.VideoLibraryView }))
);
const NewsView = lazyPage(() =>
  import('./components/NewsView').then((m) => ({ default: m.NewsView }))
);
const TenseMatrixView = lazyPage(() =>
  import('./components/TenseMatrixView').then((m) => ({ default: m.TenseMatrixView }))
);
const VocabFlashcardsView = lazyPage(() =>
  import('./components/VocabFlashcardsView').then((m) => ({ default: m.VocabFlashcardsView }))
);
const ExamCenterView = lazyPage(() =>
  import('./components/ExamCenterView').then((m) => ({ default: m.ExamCenterView }))
);
const AlcptFormsView = lazyPage(() =>
  import('./components/AlcptFormsView').then((m) => ({ default: m.AlcptFormsView }))
);
const NavyReferenceView = lazyPage(() =>
  import('./components/NavyReferenceView').then((m) => ({ default: m.NavyReferenceView }))
);
const InstructorConsoleView = lazyPage(() =>
  import('./components/InstructorConsoleView').then((m) => ({ default: m.InstructorConsoleView }))
);
const SearchDialog = lazyPage(() =>
  import('./components/SearchDialog').then((m) => ({ default: m.SearchDialog }))
);
const ExportDialog = lazyPage(() =>
  import('./components/ExportDialog').then((m) => ({ default: m.ExportDialog }))
);

/** 學員常用的頁面；首頁顯示後趁閒置先下載，換頁就不用等。 */
const PRELOAD_PAGES = [
  CurriculumView,
  VocabFlashcardsView,
  ExamCenterView,
  SearchDialog,
  TenseMatrixView,
  NavyReferenceView,
];

const SPEECH_RATES: SpeechRate[] = [0.8, 1.0, 1.2];

function videoBookOf(route: Route): number | null {
  return route.view === 'videos' ? route.bookId : null;
}

function newsIdOf(route: Route): string | null {
  return route.view === 'news' ? route.newsId : null;
}

function withRoute(progress: AppProgressState, route: Route): AppProgressState {
  if (route.view !== 'curriculum') return progress;
  if (progress.lastBookId === route.bookId && progress.lastLessonNumber === route.lessonNumber) {
    return progress;
  }
  return { ...progress, lastBookId: route.bookId, lastLessonNumber: route.lessonNumber };
}

export function App() {
  const [activeView, setActiveView] = useState<AppView>(() => parseHash(window.location.hash).view);
  const [videoBookId, setVideoBookId] = useState<number | null>(() =>
    videoBookOf(parseHash(window.location.hash))
  );
  const [newsId, setNewsId] = useState<string | null>(() =>
    newsIdOf(parseHash(window.location.hash))
  );
  const [progress, setProgress] = useState<AppProgressState>(() =>
    withRoute(loadProgress(), parseHash(window.location.hash))
  );
  const currentHashRef = useRef(toHash(parseHash(window.location.hash)));
  const examActiveRef = useRef(false);
  const [immersionMode, setImmersionMode] = useState(false);
  const [speechRate, setSpeechRate] = useState<SpeechRate>(1.0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  // 搜尋與匯出視窗第一次開啟才掛載，之後保留
  const [dialogsUsed, setDialogsUsed] = useState({ search: false, export: false });
  const [checkInOpen, setCheckInOpen] = useState(false);
  /** 清除學員資料後加一，讓頁面重新掛載，不留前一位的作答與成績畫面。 */
  const [learnerKey, setLearnerKey] = useState(0);
  const [initialBookExamId, setInitialBookExamId] = useState<number | null>(null);
  const [autoStartPlacement, setAutoStartPlacement] = useState(false);
  const [studentIdentity, setStudentIdentity] = useState<StudentIdentity | null>(() =>
    loadStudentIdentity()
  );
  const [schoolConfig, setSchoolConfig] = useState<SchoolPublicConfig>(DEFAULT_SCHOOL_CONFIG);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>('idle');
  const syncTimerRef = useRef<number | null>(null);
  const { toggleScheme } = useColorScheme();

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  useEffect(() => {
    fetchPublicSchoolConfig().then(setSchoolConfig).catch(() => {});
  }, []);

  // Debounced background progress sync when student identity is registered
  useEffect(() => {
    if (!studentIdentity) return;
    if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = window.setTimeout(async () => {
      setSyncStatus('syncing');
      const result = await syncStudentProgress(studentIdentity, progress);
      setSyncStatus(result);
    }, 600);
    return () => {
      if (syncTimerRef.current) window.clearTimeout(syncTimerRef.current);
    };
  }, [progress, studentIdentity]);

  // Global keyboard shortcut: Cmd/Ctrl + K for Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const openSearch = () => {
    setDialogsUsed((prev) => ({ ...prev, search: true }));
    setSearchOpen(true);
  };

  const openExport = () => {
    setDialogsUsed((prev) => ({ ...prev, export: true }));
    setExportOpen(true);
  };

  const confirmLeaveExam = () =>
    !examActiveRef.current ||
    window.confirm('測驗還沒交卷，離開後這次的作答不會保留。確定要離開嗎？');

  // 網址是頁面狀態的唯一來源：點選單、上一頁、貼連結都走這裡
  useEffect(() => {
    const onHashChange = () => {
      const route = parseHash(window.location.hash);
      const hash = toHash(route);
      if (window.location.hash && window.location.hash !== hash) {
        window.history.replaceState(null, '', hash);
      }
      if (hash === currentHashRef.current) return;
      if (!confirmLeaveExam()) {
        // 補回測驗的網址；瀏覽器此時會沿用上一頁的分頁標題，所以一併還原
        window.history.pushState(null, '', currentHashRef.current);
        document.title = pageTitle(parseHash(currentHashRef.current));
        return;
      }
      examActiveRef.current = false;
      currentHashRef.current = hash;
      stopSpeaking();
      setProgress((prev) => withRoute(prev, route));
      setVideoBookId(videoBookOf(route));
      setNewsId(newsIdOf(route));
      setActiveView(route.view);
    };
    // 直接開啟無法辨識的網址時，也改成實際顯示頁面的網址
    if (window.location.hash && window.location.hash !== currentHashRef.current) {
      window.history.replaceState(null, '', currentHashRef.current);
    }
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = pageTitle(
      activeView === 'curriculum'
        ? { view: activeView, bookId: progress.lastBookId, lessonNumber: progress.lastLessonNumber }
        : activeView === 'videos'
        ? { view: activeView, bookId: videoBookId }
        : activeView === 'news'
        ? { view: activeView, newsId }
        : { view: activeView }
    );
  }, [activeView, videoBookId, newsId, progress.lastBookId, progress.lastLessonNumber]);

  // 首頁顯示後趁閒置預先下載教材；省流量模式不預載
  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const preload = () => {
      void preloadAudioManifest();
      PRELOAD_PAGES.forEach((page) => page.preload().catch(() => {}));
    };
    if (!('requestIdleCallback' in window)) {
      const timer = setTimeout(preload, 1500);
      return () => clearTimeout(timer);
    }
    const id = window.requestIdleCallback(preload, { timeout: 4000 });
    return () => window.cancelIdleCallback(id);
  }, []);

  /** 回傳 false 代表使用者選擇留在測驗。 */
  const navigate = (route: Route, scroll = true): boolean => {
    const hash = toHash(route);
    if (hash !== currentHashRef.current) {
      if (!confirmLeaveExam()) return false;
      examActiveRef.current = false;
      window.location.hash = hash;
    }
    stopSpeaking();
    if (scroll) scrollToTop();
    return true;
  };

  const handleSelectView = (view: AppView) => {
    navigate(
      view === 'curriculum'
        ? { view, bookId: progress.lastBookId, lessonNumber: progress.lastLessonNumber }
        : view === 'videos'
        ? { view, bookId: null }
        : view === 'news'
        ? { view, newsId: null }
        : { view }
    );
  };

  const handleOpenBook = (bookId: number, lessonNumber: LessonNumber = 1) => {
    navigate({ view: 'curriculum', bookId, lessonNumber });
  };

  const handleCycleSpeechRate = () => {
    setSpeechRate((prev) => {
      const idx = SPEECH_RATES.indexOf(prev);
      return SPEECH_RATES[(idx + 1) % SPEECH_RATES.length];
    });
  };

  const handleToggleLessonDone = (lessonId: string) => {
    setProgress((prev) => toggleLessonDone(prev, lessonId));
  };

  const handleRateVocab = (vocabId: string, status: SrsStatus) => {
    setProgress((prev) => updateVocabSrs(prev, vocabId, status));
  };

  const handleSubmitExam = (
    attempt: ExamAttempt,
    newWrongIds: string[],
    correctedIds: string[]
  ) => {
    setProgress((prev) =>
      recordExamResult(prev, attempt, newWrongIds, correctedIds)
    );
    if (studentIdentity) {
      setSyncStatus('syncing');
      submitExamToCloud(studentIdentity, attempt, newWrongIds).then(setSyncStatus);
    }
  };

  const handleCompletePlacement = (
    score: number,
    track: TrackTier,
    breakdown: PlacementBreakdown
  ) => {
    setProgress((prev) => savePlacementResult(prev, score, track, breakdown));
  };

  const handleCompleteReading = (readingId: string) => {
    setProgress((prev) => markReadingDone(prev, readingId));
  };

  const handleCompleteListening = (listeningId: string) => {
    setProgress((prev) => markListeningDone(prev, listeningId));
  };

  const handleCompleteDrill = (drillId: string) => {
    setProgress((prev) => markDrillDone(prev, drillId));
  };

  const handleCompleteVideo = (videoId: string) => {
    setProgress((prev) => markVideoDone(prev, videoId));
  };

  const handleSubmitVideoQuiz = (wrongIds: string[], correctIds: string[]) => {
    setProgress((prev) => updateWrongQuestions(prev, wrongIds, correctIds));
  };

  const handleStartBookExam = (bookId: number) => {
    if (navigate({ view: 'exam' })) setInitialBookExamId(bookId);
  };

  const handleStartPlacement = () => {
    if (navigate({ view: 'exam' })) setAutoStartPlacement(true);
  };

  const handleUnregister = () => {
    clearLocalStudentRecords();
    clearAllWatch();
    clearAlcptHistory();
    stopSpeaking();
    setStudentIdentity(null);
    setProgress(withRoute(DEFAULT_PROGRESS, parseHash(window.location.hash)));
    setSyncStatus('idle');
    setLearnerKey((prev) => prev + 1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeView={activeView}
        onSelectView={handleSelectView}
        immersionMode={immersionMode}
        onToggleImmersion={() => setImmersionMode((prev) => !prev)}
        speechRate={speechRate}
        onCycleSpeechRate={handleCycleSpeechRate}
        onOpenSearch={openSearch}
        onOpenExport={openExport}
        onOpenCheckIn={() => setCheckInOpen(true)}
        onToggleTheme={toggleScheme}
        wrongCount={progress.wrongQuestionIds.length}
        studentIdentity={studentIdentity}
        syncStatus={syncStatus}
      />

      <main key={learnerKey} className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeView === 'dashboard' && (
          <DashboardView
            progress={progress}
            immersionMode={immersionMode}
            studentIdentity={studentIdentity}
            schoolConfig={schoolConfig}
            syncStatus={syncStatus}
            onOpenCheckIn={() => setCheckInOpen(true)}
            onOpenBook={handleOpenBook}
            onStartPlacement={handleStartPlacement}
            onNavigate={handleSelectView}
          />
        )}

        <PageErrorBoundary key={activeView}>
          <Suspense fallback={<PageLoading />}>
            {activeView === 'curriculum' && (
              <CurriculumView
                bookId={progress.lastBookId}
                lessonNumber={progress.lastLessonNumber}
                progress={progress}
                immersionMode={immersionMode}
                speechRate={speechRate}
                onSelectBookLesson={(bookId, lessonNumber) =>
                  navigate({ view: 'curriculum', bookId, lessonNumber }, false)
                }
                onToggleLessonDone={handleToggleLessonDone}
                onCompleteReading={handleCompleteReading}
                onCompleteListening={handleCompleteListening}
                onCompleteDrill={handleCompleteDrill}
                onCompleteVideo={handleCompleteVideo}
                onSubmitVideoQuiz={handleSubmitVideoQuiz}
                onStartBookExam={handleStartBookExam}
              />
            )}

            {activeView === 'videos' && (
              <VideoLibraryView
                bookId={videoBookId}
                progress={progress}
                immersionMode={immersionMode}
                onOpenVideo={(bookId) => navigate({ view: 'videos', bookId })}
                onOpenBook={(bookId) => handleOpenBook(bookId)}
                onCompleteVideo={handleCompleteVideo}
                onSubmitQuiz={handleSubmitVideoQuiz}
              />
            )}

            {activeView === 'news' && (
              <NewsView
                newsId={newsId}
                immersionMode={immersionMode}
                onOpenNews={(id) => navigate({ view: 'news', newsId: id })}
              />
            )}

            {activeView === 'tenses' && (
              <TenseMatrixView
                immersionMode={immersionMode}
                speechRate={speechRate}
                onJumpToBook={(bookId) => handleOpenBook(bookId, 1)}
              />
            )}

            {activeView === 'vocab' && (
              <VocabFlashcardsView
                progress={progress}
                immersionMode={immersionMode}
                speechRate={speechRate}
                onRateVocab={handleRateVocab}
              />
            )}

            {activeView === 'exam' && (
              <ExamCenterView
                progress={progress}
                schoolConfig={schoolConfig}
                immersionMode={immersionMode}
                speechRate={speechRate}
                initialBookExamId={initialBookExamId}
                autoStartPlacement={autoStartPlacement}
                onClearInitialBookExam={() => setInitialBookExamId(null)}
                onClearAutoPlacement={() => setAutoStartPlacement(false)}
                onCompletePlacement={handleCompletePlacement}
                onCompleteListening={handleCompleteListening}
                onSubmitExam={handleSubmitExam}
                onActiveChange={(active) => {
                  examActiveRef.current = active;
                }}
              />
            )}

            {activeView === 'alcpt' && <AlcptFormsView speechRate={speechRate} />}

            {activeView === 'navy' && (
              <NavyReferenceView
                immersionMode={immersionMode}
                speechRate={speechRate}
              />
            )}

            {activeView === 'instructor' && (
              <InstructorConsoleView
                localIdentity={studentIdentity}
                localProgress={progress}
                onConfigUpdated={setSchoolConfig}
              />
            )}
          </Suspense>
        </PageErrorBoundary>
      </main>

      <footer className="mt-8 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5 text-center text-xs text-[var(--text-muted)]">
        <p className="font-semibold text-[var(--text-secondary)]">
          {SITE_NAME} {SITE_NAME_EN}｜個人自學、非官方
        </p>
        <p className="mt-1 px-4">
          涵蓋初級班（B1–12）、儲備班（B13–18）、精進班（B19–30）分級測驗與題庫，僅供赴美受訓與 ECL / ALCPT 備考研習使用。
        </p>
        <p className="mt-1 px-4 font-semibold text-[var(--text-secondary)]">
          本站為個人製作的自學網站，與任何學校、軍事機構及 DLIELC 均無隸屬或授權關係，內容不代表其立場。
        </p>
        <p className="mt-1">
          {HAS_AUDIO
            ? '教材朗讀由 AI 合成語音錄製，無法播放時改用瀏覽器內建語音。'
            : '教材朗讀使用瀏覽器內建語音，音色依裝置而異。'}
        </p>
      </footer>

      <PageErrorBoundary>
        <Suspense fallback={null}>
          {dialogsUsed.search && (
            <SearchDialog
              isOpen={searchOpen}
              onClose={() => setSearchOpen(false)}
              speechRate={speechRate}
              onJumpToBook={handleOpenBook}
            />
          )}
          {dialogsUsed.export && (
            <ExportDialog
              isOpen={exportOpen}
              onClose={() => setExportOpen(false)}
              progress={progress}
              onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
            />
          )}
        </Suspense>
      </PageErrorBoundary>

      <StudentCheckInDialog
        isOpen={checkInOpen}
        onClose={() => setCheckInOpen(false)}
        identity={studentIdentity}
        schoolConfig={schoolConfig}
        progress={progress}
        onRegistered={(id) => {
          setStudentIdentity(id);
          setSyncStatus(id.mode === 'firebase' ? 'synced' : 'unconfigured');
        }}
        onUnregister={handleUnregister}
      />
    </div>
  );
}

function PageLoading() {
  return (
    <p role="status" className="py-24 text-center text-sm font-semibold text-[var(--text-secondary)]">
      載入中…
    </p>
  );
}

export default App;
