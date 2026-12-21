import { useEffect, useRef, useState } from 'react';
import { CurriculumView } from './components/CurriculumView';
import { DashboardView } from './components/DashboardView';
import { ExamCenterView } from './components/ExamCenterView';
import { AlcptFormsView } from './components/AlcptFormsView';
import { ExportDialog } from './components/ExportDialog';
import { Header } from './components/Header';
import { InstructorConsoleView } from './components/InstructorConsoleView';
import { NavyReferenceView } from './components/NavyReferenceView';
import { SearchDialog } from './components/SearchDialog';
import { StudentCheckInDialog } from './components/StudentCheckInDialog';
import { TenseMatrixView } from './components/TenseMatrixView';
import { VocabFlashcardsView } from './components/VocabFlashcardsView';
import { DEFAULT_SCHOOL_CONFIG } from './data/demoAnalytics';
import {
  fetchPublicSchoolConfig,
  loadStudentIdentity,
  saveStudentIdentity,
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
import { stopSpeaking } from './utils/speech';
import {
  DEFAULT_PROGRESS,
  loadProgress,
  markDrillDone,
  markListeningDone,
  markReadingDone,
  recordExamResult,
  savePlacementResult,
  saveProgress,
  toggleLessonDone,
  updateVocabSrs,
} from './utils/storage';
import { useColorScheme } from './utils/theme';

const SPEECH_RATES: SpeechRate[] = [0.8, 1.0, 1.2];

export function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [progress, setProgress] = useState<AppProgressState>(() => loadProgress());
  const [immersionMode, setImmersionMode] = useState(false);
  const [speechRate, setSpeechRate] = useState<SpeechRate>(1.0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [checkInOpen, setCheckInOpen] = useState(false);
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
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleSelectView = (view: AppView) => {
    stopSpeaking();
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBook = (bookId: number, lessonNumber: 1 | 2 | 3 | 4 = 1) => {
    stopSpeaking();
    setProgress((prev) => ({
      ...prev,
      lastBookId: bookId,
      lastLessonNumber: lessonNumber,
    }));
    setActiveView('curriculum');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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

  const handleStartBookExam = (bookId: number) => {
    stopSpeaking();
    setInitialBookExamId(bookId);
    setActiveView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartPlacement = () => {
    stopSpeaking();
    setAutoStartPlacement(true);
    setActiveView('exam');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnregister = () => {
    saveStudentIdentity(null);
    setStudentIdentity(null);
    setSyncStatus('idle');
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
        onOpenSearch={() => setSearchOpen(true)}
        onOpenExport={() => setExportOpen(true)}
        onOpenCheckIn={() => setCheckInOpen(true)}
        onToggleTheme={toggleScheme}
        wrongCount={progress.wrongQuestionIds.length}
        studentIdentity={studentIdentity}
        syncStatus={syncStatus}
      />

      <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-6 sm:py-8">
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

        {activeView === 'curriculum' && (
          <CurriculumView
            bookId={progress.lastBookId}
            lessonNumber={progress.lastLessonNumber}
            progress={progress}
            immersionMode={immersionMode}
            speechRate={speechRate}
            onSelectBookLesson={(bookId, lessonNumber) =>
              setProgress((prev) => ({
                ...prev,
                lastBookId: bookId,
                lastLessonNumber: lessonNumber,
              }))
            }
            onToggleLessonDone={handleToggleLessonDone}
            onCompleteReading={handleCompleteReading}
            onCompleteListening={handleCompleteListening}
            onCompleteDrill={handleCompleteDrill}
            onStartBookExam={handleStartBookExam}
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
      </main>

      <footer className="mt-8 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5 text-center text-xs text-[var(--text-muted)]">
        <p className="font-semibold text-[var(--text-secondary)]">
          {schoolConfig.schoolName}（R.O.C. Naval Academy）× DLIELC American Language Course (Books 1–30)
        </p>
        <p className="mt-1">
          涵蓋初級班（B1–12）、儲備班（B13–18）、精進班（B19–30）分級測驗與專屬題庫，僅供赴美受訓與 ECL / ALCPT 備考研習使用。
        </p>
      </footer>

      <SearchDialog
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        speechRate={speechRate}
        onJumpToBook={handleOpenBook}
      />

      <ExportDialog
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        progress={progress}
        onResetProgress={() => setProgress(DEFAULT_PROGRESS)}
      />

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

export default App;
