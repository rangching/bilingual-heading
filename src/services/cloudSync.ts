import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore';
import {
  signInAnonymously,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  DEFAULT_ACCESS_CODE,
  DEFAULT_SCHOOL_CONFIG,
  DEMO_PROFILES,
  DEMO_SUBMISSIONS,
} from '../data/demoAnalytics';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import type {
  ExamSubmissionRecord,
  SchoolPublicConfig,
  SkillStatsMap,
  StudentIdentity,
  StudentProfileRecord,
} from '../types/analytics';
import type { AppProgressState, ExamAttempt, QuizSkill } from '../types/curriculum';

const IDENTITY_KEY = 'rocna-alc-student-identity-v1';
const LOCAL_CONFIG_KEY = 'rocna-alc-local-school-config-v1';
const LOCAL_ACCESS_KEY = 'rocna-alc-local-access-code-v1';
const LOCAL_SUBMISSIONS_KEY = 'rocna-alc-local-submissions-v1';

const SKILLS: QuizSkill[] = ['grammar', 'tense', 'vocabulary', 'context'];

function emptySkillStats(): SkillStatsMap {
  return {
    grammar: { correct: 0, total: 0 },
    tense: { correct: 0, total: 0 },
    vocabulary: { correct: 0, total: 0 },
    context: { correct: 0, total: 0 },
  };
}

export function computeSkillStatsFromHistory(history: ExamAttempt[]): SkillStatsMap {
  const agg = emptySkillStats();
  for (const att of history) {
    for (const sk of SKILLS) {
      const s = att.skillBreakdown?.[sk];
      if (s) {
        agg[sk].correct += Number(s.correct) || 0;
        agg[sk].total += Number(s.total) || 0;
      }
    }
  }
  return agg;
}

export function loadStudentIdentity(): StudentIdentity | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(IDENTITY_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StudentIdentity;
  } catch {
    return null;
  }
}

export function saveStudentIdentity(identity: StudentIdentity | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!identity) {
      localStorage.removeItem(IDENTITY_KEY);
    } else {
      localStorage.setItem(IDENTITY_KEY, JSON.stringify(identity));
    }
  } catch {
    // ignore storage errors
  }
}

export function loadLocalSchoolConfig(): SchoolPublicConfig {
  if (typeof window === 'undefined') return DEFAULT_SCHOOL_CONFIG;
  try {
    const raw = localStorage.getItem(LOCAL_CONFIG_KEY);
    if (!raw) return DEFAULT_SCHOOL_CONFIG;
    return { ...DEFAULT_SCHOOL_CONFIG, ...(JSON.parse(raw) as Partial<SchoolPublicConfig>) };
  } catch {
    return DEFAULT_SCHOOL_CONFIG;
  }
}

export function loadLocalAccessCode(): string {
  if (typeof window === 'undefined') return DEFAULT_ACCESS_CODE;
  try {
    return localStorage.getItem(LOCAL_ACCESS_KEY) || DEFAULT_ACCESS_CODE;
  } catch {
    return DEFAULT_ACCESS_CODE;
  }
}

function loadLocalSubmissions(): ExamSubmissionRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(LOCAL_SUBMISSIONS_KEY);
    return raw ? (JSON.parse(raw) as ExamSubmissionRecord[]) : [];
  } catch {
    return [];
  }
}

function saveLocalSubmissions(list: ExamSubmissionRecord[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(LOCAL_SUBMISSIONS_KEY, JSON.stringify(list.slice(0, 100)));
  } catch {
    // ignore storage errors
  }
}

function buildProfilePayload(identity: StudentIdentity, progress: AppProgressState) {
  const vocabValues = Object.values(progress.vocabProgress);
  const masteredVocabCount = vocabValues.filter((v) => v.status === 'mastered').length;
  const learningVocabCount = vocabValues.filter((v) => v.status === 'learning').length;
  const latestEclEstimate = progress.examHistory[0]?.eclEstimate ?? null;
  const bestEclEstimate = progress.examHistory.length
    ? Math.max(...progress.examHistory.map((e) => e.eclEstimate))
    : null;

  return {
    ownerUid: identity.uid,
    accessCode: identity.accessCode,
    classCohort: identity.classCohort.trim().slice(0, 40),
    studentId: identity.studentId.trim().slice(0, 30),
    displayName: identity.displayName.trim().slice(0, 40),
    completedLessons: progress.completedLessons.slice(0, 48),
    completedLessonsCount: Math.min(48, progress.completedLessons.length),
    masteredVocabCount: Math.min(500, masteredVocabCount),
    learningVocabCount: Math.min(500, learningVocabCount),
    wrongQuestionIds: progress.wrongQuestionIds.slice(0, 120),
    totalExams: Math.min(5000, progress.examHistory.length),
    latestEclEstimate,
    bestEclEstimate,
    skillStats: computeSkillStatsFromHistory(progress.examHistory),
    lastActiveAt: new Date().toISOString(),
  };
}

export async function fetchPublicSchoolConfig(): Promise<SchoolPublicConfig> {
  if (!isFirebaseConfigured || !db) {
    return loadLocalSchoolConfig();
  }
  try {
    const snap = await getDoc(doc(db, 'schoolConfig', 'public'));
    if (snap.exists()) {
      const data = snap.data() as Partial<SchoolPublicConfig>;
      return {
        schoolName: data.schoolName || DEFAULT_SCHOOL_CONFIG.schoolName,
        eclPassThreshold:
          typeof data.eclPassThreshold === 'number'
            ? data.eclPassThreshold
            : DEFAULT_SCHOOL_CONFIG.eclPassThreshold,
        cohorts:
          Array.isArray(data.cohorts) && data.cohorts.length > 0
            ? data.cohorts
            : DEFAULT_SCHOOL_CONFIG.cohorts,
      };
    }
  } catch {
    // Fallback to default config if public config not yet created
  }
  return DEFAULT_SCHOOL_CONFIG;
}

export async function registerStudentIdentity(
  input: {
    classCohort: string;
    studentId: string;
    displayName: string;
    accessCode: string;
  },
  progress: AppProgressState
): Promise<{ ok: true; identity: StudentIdentity } | { ok: false; error: string }> {
  const cleanCohort = input.classCohort.trim();
  const cleanId = input.studentId.trim();
  const cleanName = input.displayName.trim();
  const cleanCode = input.accessCode.trim();

  if (!cleanCohort || !cleanId || !cleanName || cleanCode.length < 4) {
    return { ok: false, error: '請完整填寫年班／隊別、學號、姓名與至少 4 碼校方通行碼。' };
  }

  if (!isFirebaseConfigured || !auth || !db) {
    const expected = loadLocalAccessCode();
    if (cleanCode !== expected) {
      return {
        ok: false,
        error: `校方通行碼不正確（目前本機示範模式預設為 ${expected}）。`,
      };
    }
    const existing = loadStudentIdentity();
    const identity: StudentIdentity = {
      uid: existing?.uid || `local-${cleanId.toLowerCase().replace(/[^a-z0-9]/g, '') || Date.now()}`,
      classCohort: cleanCohort,
      studentId: cleanId,
      displayName: cleanName,
      accessCode: cleanCode,
      registeredAt: existing?.registeredAt || new Date().toISOString(),
      mode: 'local-demo',
    };
    saveStudentIdentity(identity);
    return { ok: true, identity };
  }

  try {
    const currentUser = auth.currentUser ?? (await signInAnonymously(auth)).user;
    const identity: StudentIdentity = {
      uid: currentUser.uid,
      classCohort: cleanCohort,
      studentId: cleanId,
      displayName: cleanName,
      accessCode: cleanCode,
      registeredAt: new Date().toISOString(),
      mode: 'firebase',
    };

    const payload = buildProfilePayload(identity, progress);
    await setDoc(doc(db, 'studentProfiles', currentUser.uid), {
      ...payload,
      updatedAt: serverTimestamp(),
    });

    saveStudentIdentity(identity);
    return { ok: true, identity };
  } catch (err) {
    const code = (err as { code?: string })?.code || '';
    if (code.includes('permission-denied')) {
      return {
        ok: false,
        error: '校方通行碼不正確，或資料庫安全規則尚未啟用。請向教官確認通行碼。',
      };
    }
    return {
      ok: false,
      error: `雲端登記失敗（${code || '網路異常'}），請稍後再試。`,
    };
  }
}

export async function syncStudentProgress(
  identity: StudentIdentity,
  progress: AppProgressState
): Promise<'synced' | 'unconfigured' | 'error'> {
  if (!isFirebaseConfigured || !db || identity.mode !== 'firebase') {
    return 'unconfigured';
  }
  try {
    const payload = buildProfilePayload(identity, progress);
    await setDoc(
      doc(db, 'studentProfiles', identity.uid),
      {
        ...payload,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
    return 'synced';
  } catch {
    return 'error';
  }
}

export async function submitExamToCloud(
  identity: StudentIdentity,
  attempt: ExamAttempt,
  wrongQuestionIds: string[]
): Promise<'synced' | 'unconfigured' | 'error'> {
  const localRecord: ExamSubmissionRecord = {
    id: attempt.id,
    ownerUid: identity.uid,
    classCohort: identity.classCohort,
    studentId: identity.studentId,
    displayName: identity.displayName,
    mode: attempt.mode,
    totalQuestions: attempt.totalQuestions,
    correctCount: attempt.correctCount,
    eclEstimate: attempt.eclEstimate,
    durationSec: attempt.durationSec,
    skillBreakdown: attempt.skillBreakdown,
    wrongQuestionIds: wrongQuestionIds.slice(0, 120),
    submittedAt: attempt.timestamp,
    source: 'local',
  };

  if (!isFirebaseConfigured || !db || identity.mode !== 'firebase') {
    const prev = loadLocalSubmissions();
    saveLocalSubmissions([localRecord, ...prev]);
    return 'unconfigured';
  }

  try {
    await addDoc(collection(db, 'examSubmissions'), {
      ownerUid: identity.uid,
      accessCode: identity.accessCode,
      classCohort: identity.classCohort.trim().slice(0, 40),
      studentId: identity.studentId.trim().slice(0, 30),
      displayName: identity.displayName.trim().slice(0, 40),
      mode: attempt.mode.slice(0, 80),
      totalQuestions: Math.max(1, Math.min(120, Math.round(attempt.totalQuestions))),
      correctCount: Math.max(0, Math.min(attempt.totalQuestions, Math.round(attempt.correctCount))),
      eclEstimate: Math.max(0, Math.min(100, attempt.eclEstimate)),
      durationSec: Math.max(0, Math.min(7200, Math.round(attempt.durationSec))),
      skillBreakdown: attempt.skillBreakdown,
      wrongQuestionIds: wrongQuestionIds.slice(0, 120),
      submittedAt: attempt.timestamp,
      createdAt: serverTimestamp(),
    });
    return 'synced';
  } catch {
    return 'error';
  }
}

export async function signInInstructor(email: string, password: string) {
  if (!isFirebaseConfigured || !auth) {
    throw new Error('Firebase 尚未設定');
  }
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  return cred.user;
}

export async function signOutInstructor(): Promise<void> {
  if (isFirebaseConfigured && auth) {
    await signOut(auth);
  }
}

export async function checkIsAdmin(uid: string): Promise<boolean> {
  if (!isFirebaseConfigured || !db || !uid) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export function getDemoMergedAnalytics(
  localIdentity: StudentIdentity | null,
  localProgress: AppProgressState
): {
  profiles: StudentProfileRecord[];
  submissions: ExamSubmissionRecord[];
  config: SchoolPublicConfig;
  accessCode: string;
} {
  const config = loadLocalSchoolConfig();
  const accessCode = loadLocalAccessCode();
  const profiles: StudentProfileRecord[] = [...DEMO_PROFILES];
  const submissions: ExamSubmissionRecord[] = [...loadLocalSubmissions(), ...DEMO_SUBMISSIONS];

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
      skillStats: built.skillStats,
      lastActiveAt: built.lastActiveAt,
      source: 'local',
    };
    profiles.unshift(localProfile);
  }

  submissions.sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  return { profiles, submissions, config, accessCode };
}

export async function fetchSchoolAnalyticsData(): Promise<{
  profiles: StudentProfileRecord[];
  submissions: ExamSubmissionRecord[];
  config: SchoolPublicConfig;
  accessCode: string;
}> {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase 尚未設定');
  }

  const [profilesSnap, subsSnap, pubSnap, accSnap] = await Promise.all([
    getDocs(collection(db, 'studentProfiles')),
    getDocs(query(collection(db, 'examSubmissions'), orderBy('submittedAt', 'desc'))),
    getDoc(doc(db, 'schoolConfig', 'public')),
    getDoc(doc(db, 'schoolConfig', 'access')),
  ]);

  const profiles: StudentProfileRecord[] = profilesSnap.docs.map((d) => {
    const data = d.data();
    return {
      ownerUid: data.ownerUid || d.id,
      classCohort: data.classCohort || '未分班',
      studentId: data.studentId || '—',
      displayName: data.displayName || '未命名',
      completedLessons: Array.isArray(data.completedLessons) ? data.completedLessons : [],
      completedLessonsCount: Number(data.completedLessonsCount) || 0,
      masteredVocabCount: Number(data.masteredVocabCount) || 0,
      learningVocabCount: Number(data.learningVocabCount) || 0,
      wrongQuestionIds: Array.isArray(data.wrongQuestionIds) ? data.wrongQuestionIds : [],
      totalExams: Number(data.totalExams) || 0,
      latestEclEstimate:
        typeof data.latestEclEstimate === 'number' ? data.latestEclEstimate : null,
      bestEclEstimate:
        typeof data.bestEclEstimate === 'number' ? data.bestEclEstimate : null,
      skillStats: data.skillStats || emptySkillStats(),
      lastActiveAt: data.lastActiveAt || new Date(0).toISOString(),
      source: 'cloud',
    };
  });

  const submissions: ExamSubmissionRecord[] = subsSnap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      ownerUid: data.ownerUid || '',
      classCohort: data.classCohort || '未分班',
      studentId: data.studentId || '—',
      displayName: data.displayName || '未命名',
      mode: data.mode || '測驗',
      totalQuestions: Number(data.totalQuestions) || 0,
      correctCount: Number(data.correctCount) || 0,
      eclEstimate: Number(data.eclEstimate) || 0,
      durationSec: Number(data.durationSec) || 0,
      skillBreakdown: data.skillBreakdown || emptySkillStats(),
      wrongQuestionIds: Array.isArray(data.wrongQuestionIds) ? data.wrongQuestionIds : [],
      submittedAt: data.submittedAt || new Date(0).toISOString(),
      source: 'cloud',
    };
  });

  const config: SchoolPublicConfig = pubSnap.exists()
    ? {
        ...DEFAULT_SCHOOL_CONFIG,
        ...(pubSnap.data() as Partial<SchoolPublicConfig>),
      }
    : DEFAULT_SCHOOL_CONFIG;

  const accessCode = accSnap.exists()
    ? String(accSnap.data().accessCode || DEFAULT_ACCESS_CODE)
    : DEFAULT_ACCESS_CODE;

  return { profiles, submissions, config, accessCode };
}

export async function updateSchoolConfig(
  publicCfg: SchoolPublicConfig,
  newAccessCode: string
): Promise<void> {
  const cleanCode = newAccessCode.trim();
  if (!isFirebaseConfigured || !db) {
    try {
      localStorage.setItem(LOCAL_CONFIG_KEY, JSON.stringify(publicCfg));
      if (cleanCode.length >= 4) {
        localStorage.setItem(LOCAL_ACCESS_KEY, cleanCode);
      }
    } catch {
      // ignore storage errors
    }
    return;
  }

  await setDoc(doc(db, 'schoolConfig', 'public'), {
    schoolName: publicCfg.schoolName.trim().slice(0, 80),
    eclPassThreshold: Math.max(0, Math.min(100, Math.round(publicCfg.eclPassThreshold))),
    cohorts: publicCfg.cohorts.map((c) => c.trim()).filter(Boolean).slice(0, 30),
    updatedAt: serverTimestamp(),
  });

  if (cleanCode.length >= 4 && cleanCode.length <= 32) {
    await setDoc(doc(db, 'schoolConfig', 'access'), {
      accessCode: cleanCode,
      updatedAt: serverTimestamp(),
    });
  }
}
