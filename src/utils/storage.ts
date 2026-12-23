import type {
  AppProgressState,
  ExamAttempt,
  PlacementBreakdown,
  SrsStatus,
  TrackTier,
} from '../types/curriculum';

const STORAGE_KEY = 'rocna-alc-progress-v1';

export const DEFAULT_PROGRESS: AppProgressState = {
  completedLessons: [],
  vocabProgress: {},
  wrongQuestionIds: [],
  examHistory: [],
  lastBookId: 1,
  lastLessonNumber: 1,
  placementScore: null,
  assignedTrack: null,
  placementDate: null,
  placementBreakdown: null,
  completedReadings: [],
  completedListeningIds: [],
  completedDrillIds: [],
  completedVideos: [],
};

function isTrackTier(val: unknown): val is TrackTier {
  return val === 'basic' || val === 'reserve' || val === 'advanced';
}

export function loadProgress(): AppProgressState {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgressState>;
    return {
      completedLessons: Array.isArray(parsed.completedLessons) ? parsed.completedLessons : [],
      vocabProgress:
        parsed.vocabProgress && typeof parsed.vocabProgress === 'object' ? parsed.vocabProgress : {},
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
      lastBookId: typeof parsed.lastBookId === 'number' ? parsed.lastBookId : 1,
      lastLessonNumber:
        parsed.lastLessonNumber === 1 ||
        parsed.lastLessonNumber === 2 ||
        parsed.lastLessonNumber === 3 ||
        parsed.lastLessonNumber === 4
          ? parsed.lastLessonNumber
          : 1,
      placementScore:
        typeof parsed.placementScore === 'number' ? parsed.placementScore : null,
      assignedTrack: isTrackTier(parsed.assignedTrack) ? parsed.assignedTrack : null,
      placementDate: typeof parsed.placementDate === 'string' ? parsed.placementDate : null,
      placementBreakdown:
        parsed.placementBreakdown && typeof parsed.placementBreakdown === 'object'
          ? parsed.placementBreakdown
          : null,
      completedReadings: Array.isArray(parsed.completedReadings) ? parsed.completedReadings : [],
      completedListeningIds: Array.isArray(parsed.completedListeningIds)
        ? parsed.completedListeningIds
        : [],
      completedDrillIds: Array.isArray(parsed.completedDrillIds) ? parsed.completedDrillIds : [],
      completedVideos: Array.isArray(parsed.completedVideos) ? parsed.completedVideos : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(state: AppProgressState): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota or privacy mode fallback
  }
}

export function toggleLessonDone(state: AppProgressState, lessonId: string): AppProgressState {
  const exists = state.completedLessons.includes(lessonId);
  return {
    ...state,
    completedLessons: exists
      ? state.completedLessons.filter((id) => id !== lessonId)
      : [...state.completedLessons, lessonId],
  };
}

export function updateVocabSrs(
  state: AppProgressState,
  vocabId: string,
  status: SrsStatus
): AppProgressState {
  const prev = state.vocabProgress[vocabId];
  const now = new Date();
  const next = new Date(now);
  const daysToAdd = status === 'mastered' ? 7 : status === 'learning' ? 1 : 0;
  next.setDate(now.getDate() + daysToAdd);

  return {
    ...state,
    vocabProgress: {
      ...state.vocabProgress,
      [vocabId]: {
        status,
        reviews: (prev?.reviews ?? 0) + 1,
        lastReviewedAt: now.toISOString(),
        nextReviewAt: next.toISOString(),
      },
    },
  };
}

/** 只更新錯題本，不留測驗紀錄（影片小測驗題數少，不列入 ECL 預估）。 */
export function updateWrongQuestions(
  state: AppProgressState,
  newWrongIds: string[],
  correctedIds: string[]
): AppProgressState {
  const wrongSet = new Set(state.wrongQuestionIds);
  for (const id of correctedIds) wrongSet.delete(id);
  for (const id of newWrongIds) wrongSet.add(id);
  return { ...state, wrongQuestionIds: Array.from(wrongSet) };
}

export function recordExamResult(
  state: AppProgressState,
  attempt: ExamAttempt,
  newWrongIds: string[],
  correctedIds: string[]
): AppProgressState {
  return {
    ...updateWrongQuestions(state, newWrongIds, correctedIds),
    examHistory: [attempt, ...state.examHistory].slice(0, 30),
  };
}

export function savePlacementResult(
  state: AppProgressState,
  score: number,
  track: TrackTier,
  breakdown: PlacementBreakdown
): AppProgressState {
  return {
    ...state,
    placementScore: score,
    assignedTrack: track,
    placementDate: new Date().toISOString(),
    placementBreakdown: breakdown,
  };
}

export function markReadingDone(state: AppProgressState, readingId: string): AppProgressState {
  if (state.completedReadings.includes(readingId)) return state;
  return {
    ...state,
    completedReadings: [...state.completedReadings, readingId],
  };
}

export function markListeningDone(state: AppProgressState, listeningId: string): AppProgressState {
  if (state.completedListeningIds.includes(listeningId)) return state;
  return {
    ...state,
    completedListeningIds: [...state.completedListeningIds, listeningId],
  };
}

export function markDrillDone(state: AppProgressState, drillId: string): AppProgressState {
  if (state.completedDrillIds.includes(drillId)) return state;
  return {
    ...state,
    completedDrillIds: [...state.completedDrillIds, drillId],
  };
}

export function markVideoDone(state: AppProgressState, videoId: string): AppProgressState {
  if (state.completedVideos.includes(videoId)) return state;
  return {
    ...state,
    completedVideos: [...state.completedVideos, videoId],
  };
}
