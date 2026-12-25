import type { QuizSkill, TrackTier } from './curriculum';

export type CloudSyncStatus = 'unconfigured' | 'idle' | 'syncing' | 'synced' | 'error';

export type SkillStatsMap = Record<QuizSkill, { correct: number; total: number }>;

export interface SchoolPublicConfig {
  schoolName: string;
  eclPassThreshold: number;
  reserveCutoff: number;
  advancedCutoff: number;
  cohorts: string[];
  updatedAt?: string;
}

export interface StudentIdentity {
  uid: string;
  classCohort: string;
  studentId: string;
  displayName: string;
  registeredAt: string;
  mode: 'firebase' | 'local-demo';
}

export type RecordSource = 'cloud' | 'local' | 'demo';

export interface StudentProfileRecord {
  ownerUid: string;
  classCohort: string;
  studentId: string;
  displayName: string;
  completedLessons: string[];
  completedLessonsCount: number;
  masteredVocabCount: number;
  learningVocabCount: number;
  wrongQuestionIds: string[];
  totalExams: number;
  latestEclEstimate: number | null;
  bestEclEstimate: number | null;
  placementScore: number | null;
  assignedTrack: TrackTier | null;
  practiceCompletedCount: number;
  completedVideos: string[];
  skillStats: SkillStatsMap;
  lastActiveAt: string;
  source?: RecordSource;
}

export interface ExamSubmissionRecord {
  id: string;
  ownerUid: string;
  classCohort: string;
  studentId: string;
  displayName: string;
  mode: string;
  totalQuestions: number;
  correctCount: number;
  eclEstimate: number;
  durationSec: number;
  skillBreakdown: SkillStatsMap;
  wrongQuestionIds: string[];
  submittedAt: string;
  source?: RecordSource;
}

export interface WeakQuestionStat {
  questionId: string;
  bookId: number;
  skill: QuizSkill;
  stemEn: string;
  correctOptionText: string;
  explanationZh: string;
  wrongCount: number;
  affectedStudents: number;
}
