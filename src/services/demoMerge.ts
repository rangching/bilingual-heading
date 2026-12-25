import { DEMO_PROFILES, DEMO_SUBMISSIONS } from '../data/demoAnalytics';
import type {
  ExamSubmissionRecord,
  SchoolPublicConfig,
  StudentIdentity,
  StudentProfileRecord,
} from '../types/analytics';
import type { AppProgressState } from '../types/curriculum';
import { buildProfilePayload, loadLocalSchoolConfig, loadLocalSubmissions } from './cloudSync';

/** 示範模式的後台資料：示範學員＋本機學員。只給教官後台用，會引用完整教材。 */
export function getDemoMergedAnalytics(
  localIdentity: StudentIdentity | null,
  localProgress: AppProgressState
): {
  profiles: StudentProfileRecord[];
  submissions: ExamSubmissionRecord[];
  config: SchoolPublicConfig;
} {
  const config = loadLocalSchoolConfig();
  const profiles: StudentProfileRecord[] = [...DEMO_PROFILES];
  const submissions: ExamSubmissionRecord[] = [
    ...loadLocalSubmissions().map((s) => ({ ...s, source: 'local' as const })),
    ...DEMO_SUBMISSIONS,
  ];

  if (localIdentity) {
    const built = buildProfilePayload(localIdentity, localProgress);
    const localProfile: StudentProfileRecord = {
      ownerUid: built.ownerUid,
      classCohort: built.classCohort,
      studentId: built.studentId,
      displayName: built.displayName,
      completedLessons: built.completedLessons,
      completedLessonsCount: built.completedLessonsCount,
      masteredVocabCount: built.masteredVocabCount,
      learningVocabCount: built.learningVocabCount,
      wrongQuestionIds: built.wrongQuestionIds,
      totalExams: built.totalExams,
      latestEclEstimate: built.latestEclEstimate,
      bestEclEstimate: built.bestEclEstimate,
      placementScore: built.placementScore,
      assignedTrack: built.assignedTrack,
      practiceCompletedCount: built.practiceCompletedCount,
      completedVideos: built.completedVideos,
      skillStats: built.skillStats,
      lastActiveAt: built.lastActiveAt,
      source: 'local',
    };
    profiles.unshift(localProfile);
  }

  submissions.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  return { profiles, submissions, config };
}
