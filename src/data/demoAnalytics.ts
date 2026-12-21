import { ALL_BOOKS, ALL_QUIZZES } from './books';
import type {
  ExamSubmissionRecord,
  SchoolPublicConfig,
  SkillStatsMap,
  StudentProfileRecord,
} from '../types/analytics';
import type { TrackTier } from '../types/curriculum';

export const DEFAULT_SCHOOL_CONFIG: SchoolPublicConfig = {
  schoolName: '中華民國海軍軍官學校',
  eclPassThreshold: 70,
  reserveCutoff: 65,
  advancedCutoff: 80,
  cohorts: [
    '官校-115年班甲班',
    '官校-115年班乙班',
    '官校-116年班甲班',
    '技校-士官二專班',
    '技校-常備士官班',
    '赴美先修專班',
  ],
};

const ALL_LESSON_IDS = ALL_BOOKS.flatMap((b) => b.lessons.map((l) => l.id));

function pickWrongIds(indices: number[]): string[] {
  return indices
    .map((idx) => ALL_QUIZZES[idx % ALL_QUIZZES.length]?.id)
    .filter((id): id is string => Boolean(id));
}

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

function makeSkillStats(
  g: [number, number],
  t: [number, number],
  v: [number, number],
  c: [number, number]
): SkillStatsMap {
  return {
    grammar: { correct: g[0], total: g[1] },
    tense: { correct: t[0], total: t[1] },
    vocabulary: { correct: v[0], total: v[1] },
    context: { correct: c[0], total: c[1] },
  };
}

// Common real quiz indices biased toward higher-difficulty grammar/tense traps
const COMMON_WEAK_POOL = [
  112, 111, 102, 91, 84, 71, 61, 51, 41, 33, 21, 11, 116, 106, 97, 88, 64, 54,
];

interface DemoSeed {
  uid: string;
  cohort: string;
  studentId: string;
  name: string;
  lessons: number;
  mastered: number;
  learning: number;
  latestEcl: number | null;
  bestEcl: number | null;
  daysAgo: number;
  exams: Array<{ mode: string; total: number; correct: number; dur: number; ago: number; wrongs: number[] }>;
  skills: SkillStatsMap;
}

const DEMO_SEEDS: DemoSeed[] = [
  {
    uid: 'demo-s01',
    cohort: '赴美先修專班',
    studentId: 'N114001',
    name: '林承翰',
    lessons: 46,
    mastered: 274,
    learning: 26,
    latestEcl: 93,
    bestEcl: 95,
    daysAgo: 0,
    skills: makeSkillStats([23, 24], [21, 24], [24, 24], [19, 20]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 28, dur: 980, ago: 1, wrongs: [112, 102] },
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 19, dur: 690, ago: 5, wrongs: [116] },
    ],
  },
  {
    uid: 'demo-s02',
    cohort: '赴美先修專班',
    studentId: 'N114002',
    name: '陳怡君',
    lessons: 42,
    mastered: 245,
    learning: 38,
    latestEcl: 88,
    bestEcl: 90,
    daysAgo: 1,
    skills: makeSkillStats([21, 24], [18, 22], [22, 24], [18, 20]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 26, dur: 1120, ago: 1, wrongs: [112, 111, 84, 71] },
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 18, dur: 740, ago: 7, wrongs: [102, 91] },
    ],
  },
  {
    uid: 'demo-s03',
    cohort: '赴美先修專班',
    studentId: 'N114003',
    name: '張家豪',
    lessons: 38,
    mastered: 210,
    learning: 42,
    latestEcl: 80,
    bestEcl: 83,
    daysAgo: 2,
    skills: makeSkillStats([18, 22], [15, 22], [19, 22], [16, 18]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 24, dur: 1210, ago: 2, wrongs: [112, 111, 102, 91, 61, 51] },
      { mode: 'Book 11 單冊測驗', total: 10, correct: 8, dur: 410, ago: 6, wrongs: [102, 106] },
    ],
  },
  {
    uid: 'demo-s04',
    cohort: '官校-115年班甲班',
    studentId: '115101',
    name: '黃志遠',
    lessons: 35,
    mastered: 192,
    learning: 44,
    latestEcl: 82,
    bestEcl: 85,
    daysAgo: 1,
    skills: makeSkillStats([17, 20], [15, 20], [18, 20], [15, 18]),
    exams: [
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 16, dur: 810, ago: 1, wrongs: [112, 111, 91, 84] },
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 17, dur: 710, ago: 9, wrongs: [51, 41, 33] },
    ],
  },
  {
    uid: 'demo-s05',
    cohort: '官校-115年班甲班',
    studentId: '115104',
    name: '吳宇軒',
    lessons: 28,
    mastered: 148,
    learning: 51,
    latestEcl: 73,
    bestEcl: 76,
    daysAgo: 3,
    skills: makeSkillStats([14, 20], [12, 19], [16, 20], [14, 18]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 22, dur: 1290, ago: 3, wrongs: [112, 111, 102, 91, 84, 71, 51, 41] },
      { mode: 'Book 9 單冊測驗', total: 10, correct: 7, dur: 430, ago: 10, wrongs: [84, 88, 81] },
    ],
  },
  {
    uid: 'demo-s06',
    cohort: '官校-115年班甲班',
    studentId: '115109',
    name: '鄭羽彤',
    lessons: 31,
    mastered: 165,
    learning: 46,
    latestEcl: 77,
    bestEcl: 80,
    daysAgo: 0,
    skills: makeSkillStats([16, 20], [14, 20], [17, 20], [15, 19]),
    exams: [
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 15, dur: 780, ago: 0, wrongs: [112, 102, 91, 71, 61] },
    ],
  },
  {
    uid: 'demo-s07',
    cohort: '官校-115年班甲班',
    studentId: '115112',
    name: '李宗翰',
    lessons: 11,
    mastered: 62,
    learning: 34,
    latestEcl: 57,
    bestEcl: 60,
    daysAgo: 9,
    skills: makeSkillStats([9, 18], [8, 18], [13, 18], [10, 16]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 17, dur: 1300, ago: 9, wrongs: [112, 111, 102, 91, 84, 71, 61, 51, 41, 33, 21, 11, 116] },
    ],
  },
  {
    uid: 'demo-s08',
    cohort: '官校-115年班乙班',
    studentId: '115202',
    name: '蔡秉諺',
    lessons: 34,
    mastered: 180,
    learning: 40,
    latestEcl: 80,
    bestEcl: 82,
    daysAgo: 2,
    skills: makeSkillStats([16, 20], [15, 20], [18, 20], [14, 18]),
    exams: [
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 16, dur: 790, ago: 2, wrongs: [112, 102, 91, 84] },
      { mode: 'Book 10 單冊測驗', total: 10, correct: 8, dur: 380, ago: 8, wrongs: [91, 97] },
    ],
  },
  {
    uid: 'demo-s09',
    cohort: '官校-115年班乙班',
    studentId: '115206',
    name: '許哲維',
    lessons: 26,
    mastered: 138,
    learning: 48,
    latestEcl: 70,
    bestEcl: 75,
    daysAgo: 4,
    skills: makeSkillStats([13, 20], [12, 20], [15, 20], [13, 17]),
    exams: [
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 14, dur: 820, ago: 4, wrongs: [51, 41, 33, 21, 54, 64] },
    ],
  },
  {
    uid: 'demo-s10',
    cohort: '官校-115年班乙班',
    studentId: '115211',
    name: '楊雅雯',
    lessons: 10,
    mastered: 55,
    learning: 29,
    latestEcl: 53,
    bestEcl: 55,
    daysAgo: 11,
    skills: makeSkillStats([8, 17], [7, 17], [11, 16], [10, 15]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 16, dur: 1310, ago: 11, wrongs: [112, 111, 102, 91, 84, 71, 61, 51, 41, 33, 21, 11, 54, 64] },
    ],
  },
  {
    uid: 'demo-s11',
    cohort: '官校-115年班乙班',
    studentId: '115215',
    name: '謝冠宇',
    lessons: 22,
    mastered: 112,
    learning: 39,
    latestEcl: 67,
    bestEcl: 70,
    daysAgo: 2,
    skills: makeSkillStats([12, 18], [10, 18], [14, 18], [12, 16]),
    exams: [
      { mode: 'Book 1–12 全範圍計時衝刺考', total: 30, correct: 20, dur: 1180, ago: 2, wrongs: [112, 111, 102, 91, 84, 71, 61, 51, 41, 33] },
    ],
  },
  {
    uid: 'demo-s12',
    cohort: '官校-116年班甲班',
    studentId: '116103',
    name: '郭彥廷',
    lessons: 29,
    mastered: 152,
    learning: 44,
    latestEcl: 75,
    bestEcl: 78,
    daysAgo: 1,
    skills: makeSkillStats([14, 18], [12, 18], [15, 18], [13, 16]),
    exams: [
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 15, dur: 730, ago: 1, wrongs: [51, 41, 33, 54, 61] },
      { mode: 'Book 6 單冊測驗', total: 10, correct: 8, dur: 350, ago: 6, wrongs: [51, 54] },
    ],
  },
  {
    uid: 'demo-s13',
    cohort: '技校-士官二專班',
    studentId: 'T115007',
    name: '王柏翔',
    lessons: 20,
    mastered: 98,
    learning: 38,
    latestEcl: 65,
    bestEcl: 68,
    daysAgo: 5,
    skills: makeSkillStats([11, 18], [10, 18], [14, 18], [11, 15]),
    exams: [
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 13, dur: 840, ago: 5, wrongs: [51, 41, 33, 21, 11, 54, 64] },
    ],
  },
  {
    uid: 'demo-s14',
    cohort: '技校-士官二專班',
    studentId: 'T115014',
    name: '蘇庭葳',
    lessons: 24,
    mastered: 126,
    learning: 41,
    latestEcl: 72,
    bestEcl: 74,
    daysAgo: 3,
    skills: makeSkillStats([13, 18], [12, 18], [14, 18], [13, 16]),
    exams: [
      { mode: 'Book 7 單冊測驗', total: 10, correct: 7, dur: 410, ago: 3, wrongs: [61, 64, 71] },
      { mode: 'Book 5 單冊測驗', total: 10, correct: 8, dur: 360, ago: 10, wrongs: [41, 48] },
    ],
  },
  {
    uid: 'demo-s15',
    cohort: '技校-常備士官班',
    studentId: 'T116001',
    name: '周俊豪',
    lessons: 18,
    mastered: 88,
    learning: 36,
    latestEcl: 60,
    bestEcl: 64,
    daysAgo: 6,
    skills: makeSkillStats([10, 18], [9, 18], [13, 18], [11, 16]),
    exams: [
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 12, dur: 880, ago: 6, wrongs: [51, 41, 33, 21, 11, 54, 64, 37] },
    ],
  },
  {
    uid: 'demo-s16',
    cohort: '技校-常備士官班',
    studentId: 'T116008',
    name: '葉書瑋',
    lessons: 8,
    mastered: 42,
    learning: 25,
    latestEcl: 47,
    bestEcl: 50,
    daysAgo: 14,
    skills: makeSkillStats([7, 16], [6, 16], [10, 16], [8, 14]),
    exams: [
      { mode: 'Level I 綜合模擬 (B1–B6)', total: 20, correct: 9, dur: 890, ago: 14, wrongs: [51, 41, 33, 21, 11, 54, 64, 37, 25, 16, 8] },
    ],
  },
  {
    uid: 'demo-s17',
    cohort: '技校-士官二專班',
    studentId: 'T115019',
    name: '劉子豪',
    lessons: 19,
    mastered: 102,
    learning: 35,
    latestEcl: 68,
    bestEcl: 70,
    daysAgo: 2,
    skills: makeSkillStats([12, 18], [11, 18], [14, 18], [12, 16]),
    exams: [
      { mode: 'Book 8 單冊測驗', total: 10, correct: 7, dur: 400, ago: 2, wrongs: [71, 74, 84] },
      { mode: 'Book 4 單冊測驗', total: 10, correct: 7, dur: 390, ago: 9, wrongs: [33, 37, 41] },
    ],
  },
  {
    uid: 'demo-s18',
    cohort: '赴美先修專班',
    studentId: 'N114005',
    name: '羅振宇',
    lessons: 30,
    mastered: 174,
    learning: 40,
    latestEcl: 76,
    bestEcl: 80,
    daysAgo: 4,
    skills: makeSkillStats([15, 20], [13, 20], [17, 20], [15, 18]),
    exams: [
      { mode: 'Level II 綜合模擬 (B7–B12)', total: 20, correct: 15, dur: 790, ago: 4, wrongs: [112, 111, 102, 91, 84] },
      { mode: 'Book 12 單冊測驗', total: 10, correct: 8, dur: 420, ago: 8, wrongs: [112, 116] },
    ],
  },
];

function inferTrackFromScore(score: number | null): TrackTier | null {
  if (score === null) return null;
  if (score >= DEFAULT_SCHOOL_CONFIG.advancedCutoff) return 'advanced';
  if (score >= DEFAULT_SCHOOL_CONFIG.reserveCutoff) return 'reserve';
  return 'basic';
}

export const DEMO_PROFILES: StudentProfileRecord[] = DEMO_SEEDS.map((s) => {
  const placementScore =
    s.latestEcl !== null ? Math.max(25, Math.min(98, s.latestEcl - 4)) : null;
  return {
    ownerUid: s.uid,
    classCohort: s.cohort,
    studentId: s.studentId,
    displayName: s.name,
    completedLessons: ALL_LESSON_IDS.slice(0, s.lessons),
    completedLessonsCount: s.lessons,
    masteredVocabCount: s.mastered,
    learningVocabCount: s.learning,
    wrongQuestionIds: pickWrongIds(
      s.exams.flatMap((e) => e.wrongs).length
        ? s.exams.flatMap((e) => e.wrongs)
        : COMMON_WEAK_POOL.slice(0, 6)
    ),
    totalExams: s.exams.length,
    latestEclEstimate: s.latestEcl,
    bestEclEstimate: s.bestEcl,
    placementScore,
    assignedTrack: inferTrackFromScore(placementScore),
    practiceCompletedCount: Math.round(s.lessons * 2.4),
    skillStats: s.skills,
    lastActiveAt: daysAgoIso(s.daysAgo),
    source: 'demo',
  };
});

export const DEMO_SUBMISSIONS: ExamSubmissionRecord[] = DEMO_SEEDS.flatMap((s) =>
  s.exams.map((ex, i) => {
    const ratio = ex.correct / ex.total;
    const perSkillTotal = Math.max(1, Math.floor(ex.total / 4));
    const rem = ex.total - perSkillTotal * 4;
    const gT = perSkillTotal + (rem > 0 ? 1 : 0);
    const tT = perSkillTotal + (rem > 1 ? 1 : 0);
    const vT = perSkillTotal + (rem > 2 ? 1 : 0);
    const cT = perSkillTotal;
    const clamp = (n: number, max: number) => Math.max(0, Math.min(max, n));
    const gC = clamp(Math.round(gT * Math.min(1, ratio * 0.96)), gT);
    const tC = clamp(Math.round(tT * Math.max(0, ratio * 0.86)), tT);
    const vC = clamp(Math.round(vT * Math.min(1, ratio * 1.06)), vT);
    const cC = clamp(ex.correct - gC - tC - vC, cT);

    return {
      id: `${s.uid}-ex-${i + 1}`,
      ownerUid: s.uid,
      classCohort: s.cohort,
      studentId: s.studentId,
      displayName: s.name,
      mode: ex.mode,
      totalQuestions: ex.total,
      correctCount: ex.correct,
      eclEstimate: Math.round(ratio * 100),
      durationSec: ex.dur,
      skillBreakdown: {
        grammar: { correct: gC, total: gT },
        tense: { correct: tC, total: tT },
        vocabulary: { correct: vC, total: vT },
        context: { correct: cC, total: cT },
      },
      wrongQuestionIds: pickWrongIds(ex.wrongs),
      submittedAt: daysAgoIso(ex.ago),
      source: 'demo',
    };
  })
);
