import { Fragment, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cloud,
  Download,
  FileSpreadsheet,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  Settings,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import { TOTAL_LESSONS, VIDEO_BOOKS } from '../data/bookIndex';
import { ALL_QUIZZES } from '../data/books';
import { VIDEO_QUIZZES } from '../data/videos';
import { DEFAULT_SCHOOL_CONFIG } from '../data/schoolConfig';
import { TRACK_META } from '../data/trackMeta';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import {
  checkIsAdmin,
  fetchSchoolAnalyticsData,
  signInInstructor,
  signOutInstructor,
  updateSchoolConfig,
} from '../services/cloudSync';
import { getDemoMergedAnalytics } from '../services/demoMerge';
import type {
  ExamSubmissionRecord,
  SchoolPublicConfig,
  StudentIdentity,
  StudentProfileRecord,
  WeakQuestionStat,
} from '../types/analytics';
import type { AppProgressState, QuizSkill, TrackTier } from '../types/curriculum';
import {
  exportExamSubmissionsCsv,
  exportSchoolRosterCsv,
  exportWeakQuestionsCsv,
} from '../utils/exportData';

interface InstructorConsoleViewProps {
  localIdentity: StudentIdentity | null;
  localProgress: AppProgressState;
  onConfigUpdated: (config: SchoolPublicConfig) => void;
}

type ConsoleTab = 'overview' | 'roster' | 'weakness' | 'settings';

const SKILL_META: Array<{ key: QuizSkill; label: string }> = [
  { key: 'grammar', label: '文法結構' },
  { key: 'tense', label: '時態判讀' },
  { key: 'vocabulary', label: '軍用字彙' },
  { key: 'context', label: '實戰語境' },
];

const QUIZ_LOOKUP = new Map([...ALL_QUIZZES, ...VIDEO_QUIZZES].map((q) => [q.id, q]));

function daysSince(iso: string): number {
  const diff = Date.now() - new Date(iso).getTime();
  return Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24)));
}

function pct(correct: number, total: number): number {
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export function InstructorConsoleView({
  localIdentity,
  localProgress,
  onConfigUpdated,
}: InstructorConsoleViewProps) {
  const [tab, setTab] = useState<ConsoleTab>('overview');
  const [fbUser, setFbUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authChecked, setAuthChecked] = useState(!isFirebaseConfigured);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [profiles, setProfiles] = useState<StudentProfileRecord[]>([]);
  const [submissions, setSubmissions] = useState<ExamSubmissionRecord[]>([]);
  const [schoolConfig, setSchoolConfig] = useState<SchoolPublicConfig>(DEFAULT_SCHOOL_CONFIG);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Roster filters
  const [cohortFilter, setCohortFilter] = useState<string>('ALL');
  const [trackFilter, setTrackFilter] = useState<'ALL' | 'unassigned' | TrackTier>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [atRiskOnly, setAtRiskOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'ecl-desc' | 'ecl-asc' | 'progress' | 'active'>('ecl-asc');
  const [expandedUid, setExpandedUid] = useState<string | null>(null);

  // Settings form
  const [cfgName, setCfgName] = useState(DEFAULT_SCHOOL_CONFIG.schoolName);
  const [cfgThreshold, setCfgThreshold] = useState(DEFAULT_SCHOOL_CONFIG.eclPassThreshold);
  const [cfgReserveCutoff, setCfgReserveCutoff] = useState(DEFAULT_SCHOOL_CONFIG.reserveCutoff);
  const [cfgAdvancedCutoff, setCfgAdvancedCutoff] = useState(DEFAULT_SCHOOL_CONFIG.advancedCutoff);
  const [cfgCohortsText, setCfgCohortsText] = useState(DEFAULT_SCHOOL_CONFIG.cohorts.join('\n'));
  const [saveNotice, setSaveNotice] = useState<string | null>(null);

  const loadDemoData = () => {
    const merged = getDemoMergedAnalytics(localIdentity, localProgress);
    setProfiles(merged.profiles);
    setSubmissions(merged.submissions);
    setSchoolConfig(merged.config);
    setCfgName(merged.config.schoolName);
    setCfgThreshold(merged.config.eclPassThreshold);
    setCfgReserveCutoff(merged.config.reserveCutoff);
    setCfgAdvancedCutoff(merged.config.advancedCutoff);
    setCfgCohortsText(merged.config.cohorts.join('\n'));
  };

  const loadCloudData = async () => {
    setDataLoading(true);
    setDataError(null);
    try {
      const res = await fetchSchoolAnalyticsData();
      setProfiles(res.profiles);
      setSubmissions(res.submissions);
      setSchoolConfig(res.config);
      setCfgName(res.config.schoolName);
      setCfgThreshold(res.config.eclPassThreshold);
      setCfgReserveCutoff(res.config.reserveCutoff);
      setCfgAdvancedCutoff(res.config.advancedCutoff);
      setCfgCohortsText(res.config.cohorts.join('\n'));
    } catch (err) {
      setDataError(`讀取雲端資料失敗：${(err as Error).message || '請確認權限規則與網路連線'}`);
    } finally {
      setDataLoading(false);
    }
  };

  // Auth listener when Firebase is configured
  useEffect(() => {
    if (!isFirebaseConfigured) {
      loadDemoData();
      return;
    }
    let cancelled = false;
    let unsub: (() => void) | undefined;
    import('../lib/firebase')
      .then(({ auth, onAuthStateChanged }) => {
        if (cancelled) return;
        unsub = onAuthStateChanged(auth, async (user) => {
          setFbUser(user);
          if (user && !user.isAnonymous) {
            const ok = await checkIsAdmin(user.uid);
            setIsAdmin(ok);
            if (ok) await loadCloudData();
          } else {
            setIsAdmin(false);
          }
          setAuthChecked(true);
        });
      })
      .catch(() => {
        if (cancelled) return;
        setAuthError('無法載入雲端登入模組，請確認網路後重新整理。');
        setAuthChecked(true);
      });
    return () => {
      cancelled = true;
      unsub?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Refresh demo data whenever local student registers, completes lessons, or takes exam
  useEffect(() => {
    if (!isFirebaseConfigured) {
      loadDemoData();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localIdentity, localProgress]);

  const handleInstructorLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const user = await signInInstructor(loginEmail, loginPassword);
      const ok = await checkIsAdmin(user.uid);
      setIsAdmin(ok);
      if (ok) {
        await loadCloudData();
      } else {
        setAuthError(
          `此帳號尚未列入 admins 教官白名單。請在 Firebase Console 的 Firestore 建立 admins/${user.uid} 文件。`
        );
      }
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      setAuthError(
        code.includes('invalid-credential') || code.includes('wrong-password')
          ? '帳號或密碼錯誤，請重新確認。'
          : `登入失敗（${code || '請稍後再試'}）。`
      );
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const cohorts = cfgCohortsText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const parsedR = Number(cfgReserveCutoff);
    const parsedA = Number(cfgAdvancedCutoff);
    const parsedT = Number(cfgThreshold);
    const rCut = Math.max(
      0,
      Math.min(100, Number.isFinite(parsedR) ? parsedR : DEFAULT_SCHOOL_CONFIG.reserveCutoff)
    );
    const aCut = Math.max(
      rCut,
      Math.min(100, Number.isFinite(parsedA) ? parsedA : DEFAULT_SCHOOL_CONFIG.advancedCutoff)
    );
    const updatedCfg: SchoolPublicConfig = {
      schoolName: cfgName.trim() || DEFAULT_SCHOOL_CONFIG.schoolName,
      eclPassThreshold: Math.max(
        0,
        Math.min(100, Number.isFinite(parsedT) ? parsedT : DEFAULT_SCHOOL_CONFIG.eclPassThreshold)
      ),
      reserveCutoff: rCut,
      advancedCutoff: aCut,
      cohorts: cohorts.length ? cohorts : DEFAULT_SCHOOL_CONFIG.cohorts,
    };
    await updateSchoolConfig(updatedCfg);
    setSchoolConfig(updatedCfg);
    onConfigUpdated(updatedCfg);
    setSaveNotice(
      isFirebaseConfigured
        ? '已同步更新雲端設定！'
        : '已儲存至本機示範設定。'
    );
    window.setTimeout(() => setSaveNotice(null), 3500);
  };

  // Helper: at-risk evaluation
  const isAtRisk = (p: StudentProfileRecord) => {
    const lowEcl = p.latestEclEstimate !== null && p.latestEclEstimate < schoolConfig.eclPassThreshold;
    const inactive = daysSince(p.lastActiveAt) >= 7;
    const lowProgress = p.completedLessonsCount < TOTAL_LESSONS * 0.25;
    return lowEcl || inactive || lowProgress;
  };

  const getRiskReasons = (p: StudentProfileRecord): string[] => {
    const reasons: string[] = [];
    if (p.latestEclEstimate !== null && p.latestEclEstimate < schoolConfig.eclPassThreshold) {
      reasons.push(`ECL < ${schoolConfig.eclPassThreshold}`);
    }
    const d = daysSince(p.lastActiveAt);
    if (d >= 7) reasons.push(`${d} 天未活躍`);
    if (p.completedLessonsCount < TOTAL_LESSONS * 0.25) reasons.push('進度 < 25%');
    return reasons;
  };

  const allCohorts = useMemo(() => {
    const set = new Set<string>(schoolConfig.cohorts);
    for (const p of profiles) set.add(p.classCohort);
    return Array.from(set);
  }, [schoolConfig.cohorts, profiles]);

  // Cohort-filtered base stats
  const schoolStats = useMemo(() => {
    const totalStudents = profiles.length;
    const active7d = profiles.filter((p) => daysSince(p.lastActiveAt) < 7).length;
    const avgLessonPct = totalStudents
      ? Math.round(
          (profiles.reduce((s, p) => s + p.completedLessonsCount, 0) / (totalStudents * TOTAL_LESSONS)) * 100
        )
      : 0;
    const tested = profiles.filter((p) => p.latestEclEstimate !== null);
    const avgEcl = tested.length
      ? Math.round(tested.reduce((s, p) => s + (p.latestEclEstimate ?? 0), 0) / tested.length)
      : 0;
    const passCount = tested.filter(
      (p) => (p.latestEclEstimate ?? 0) >= schoolConfig.eclPassThreshold
    ).length;
    const passRate = tested.length ? Math.round((passCount / tested.length) * 100) : 0;
    const riskCount = profiles.filter(isAtRisk).length;

    return {
      totalStudents,
      active7d,
      avgLessonPct,
      avgEcl,
      passRate,
      passCount,
      testedCount: tested.length,
      riskCount,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profiles, schoolConfig.eclPassThreshold]);

  // Cohort comparison rows
  const cohortRows = useMemo(() => {
    const map = new Map<string, StudentProfileRecord[]>();
    for (const p of profiles) {
      const list = map.get(p.classCohort) ?? [];
      list.push(p);
      map.set(p.classCohort, list);
    }
    return Array.from(map.entries())
      .map(([cohort, list]) => {
        const tested = list.filter((p) => p.latestEclEstimate !== null);
        const avgEcl = tested.length
          ? Math.round(tested.reduce((s, p) => s + (p.latestEclEstimate ?? 0), 0) / tested.length)
          : 0;
        const passCnt = tested.filter(
          (p) => (p.latestEclEstimate ?? 0) >= schoolConfig.eclPassThreshold
        ).length;
        const avgProg = Math.round(
          (list.reduce((s, p) => s + p.completedLessonsCount, 0) / (list.length * TOTAL_LESSONS)) * 100
        );
        const avgVocab = Math.round(
          list.reduce((s, p) => s + p.masteredVocabCount, 0) / list.length
        );
        const riskCnt = list.filter(isAtRisk).length;
        return {
          cohort,
          count: list.length,
          avgProg,
          avgVocab,
          avgEcl,
          passRate: tested.length ? Math.round((passCnt / tested.length) * 100) : 0,
          riskCnt,
        };
      })
      .sort((a, b) => b.avgEcl - a.avgEcl);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profiles, schoolConfig.eclPassThreshold]);

  // ECL score histogram buckets
  const eclBuckets = useMemo(() => {
    const buckets = [
      { label: '<20', min: 0, max: 19, count: 0, color: '#ef4444' },
      { label: '20–34', min: 20, max: 34, count: 0, color: '#f97316' },
      { label: '35–49', min: 35, max: 49, count: 0, color: '#eab308' },
      { label: '50–64', min: 50, max: 64, count: 0, color: '#0ea5e9' },
      { label: '65–79', min: 65, max: 79, count: 0, color: '#10b981' },
      { label: '80+', min: 80, max: 100, count: 0, color: '#c8a03e' },
    ];
    for (const p of profiles) {
      if (p.latestEclEstimate === null) continue;
      const b = buckets.find(
        (bk) => p.latestEclEstimate! >= bk.min && p.latestEclEstimate! <= bk.max
      );
      if (b) b.count += 1;
    }
    return buckets;
  }, [profiles]);

  // Filtered & sorted roster
  const filteredRoster = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = profiles.filter((p) => {
      if (cohortFilter !== 'ALL' && p.classCohort !== cohortFilter) return false;
      if (trackFilter === 'unassigned' && p.assignedTrack !== null) return false;
      if (trackFilter !== 'ALL' && trackFilter !== 'unassigned' && p.assignedTrack !== trackFilter) {
        return false;
      }
      if (atRiskOnly && !isAtRisk(p)) return false;
      if (
        q &&
        !p.displayName.toLowerCase().includes(q) &&
        !p.studentId.toLowerCase().includes(q) &&
        !p.classCohort.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'ecl-desc') return (b.latestEclEstimate ?? -1) - (a.latestEclEstimate ?? -1);
      if (sortBy === 'ecl-asc') return (a.latestEclEstimate ?? 999) - (b.latestEclEstimate ?? 999);
      if (sortBy === 'progress') return b.completedLessonsCount - a.completedLessonsCount;
      return b.lastActiveAt.localeCompare(a.lastActiveAt);
    });
    return list;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profiles, cohortFilter, trackFilter, searchTerm, atRiskOnly, sortBy, schoolConfig.eclPassThreshold]);

  const trackBreakdown = useMemo(() => {
    const buckets: Array<{
      id: 'basic' | 'reserve' | 'advanced' | 'unassigned';
      label: string;
      range: string;
      badge: string;
      count: number;
      avgPlacement: number | null;
      avgLatest: number | null;
    }> = [
      { id: 'basic', label: '初級班', range: `ECL 20–40（前測 < ${schoolConfig.reserveCutoff}）`, badge: 'badge-teal', count: 0, avgPlacement: null, avgLatest: null },
      { id: 'reserve', label: '儲備班', range: `ECL 35–60（前測 ${schoolConfig.reserveCutoff}–${schoolConfig.advancedCutoff - 1}）`, badge: 'badge-gold', count: 0, avgPlacement: null, avgLatest: null },
      { id: 'advanced', label: '精進班', range: `ECL 65–79（含以上）（前測 ≥ ${schoolConfig.advancedCutoff}）`, badge: 'bg-[#0a1e3d] text-gold-300', count: 0, avgPlacement: null, avgLatest: null },
      { id: 'unassigned', label: '尚未分級', range: '未完成 24 題前測', badge: 'bg-[var(--bg-elevated)] text-[var(--text-muted)]', count: 0, avgPlacement: null, avgLatest: null },
    ];
    for (const bk of buckets) {
      const members = profiles.filter((p) =>
        bk.id === 'unassigned' ? p.assignedTrack === null : p.assignedTrack === bk.id
      );
      bk.count = members.length;
      const pScores = members.map((m) => m.placementScore).filter((x): x is number => x !== null);
      const lScores = members.map((m) => m.latestEclEstimate).filter((x): x is number => x !== null);
      bk.avgPlacement = pScores.length ? Math.round(pScores.reduce((a, b) => a + b, 0) / pScores.length) : null;
      bk.avgLatest = lScores.length ? Math.round(lScores.reduce((a, b) => a + b, 0) / lScores.length) : null;
    }
    return buckets;
  }, [profiles, schoolConfig.reserveCutoff, schoolConfig.advancedCutoff]);

  // School-wide skill aggregates & Top 15 weak questions
  const weaknessData = useMemo(() => {
    const totals: Record<QuizSkill, { correct: number; total: number }> = {
      grammar: { correct: 0, total: 0 },
      tense: { correct: 0, total: 0 },
      vocabulary: { correct: 0, total: 0 },
      context: { correct: 0, total: 0 },
    };
    for (const p of profiles) {
      for (const { key } of SKILL_META) {
        totals[key].correct += p.skillStats[key]?.correct || 0;
        totals[key].total += p.skillStats[key]?.total || 0;
      }
    }

    const wrongCounts = new Map<string, { count: number; users: Set<string> }>();
    for (const sub of submissions) {
      for (const qId of sub.wrongQuestionIds) {
        const entry = wrongCounts.get(qId) ?? { count: 0, users: new Set<string>() };
        entry.count += 1;
        entry.users.add(sub.ownerUid || sub.studentId);
        wrongCounts.set(qId, entry);
      }
    }

    const topWeak: WeakQuestionStat[] = Array.from(wrongCounts.entries())
      .map(([qId, info]) => {
        const q = QUIZ_LOOKUP.get(qId);
        if (!q) return null;
        return {
          questionId: q.id,
          bookId: q.bookId,
          skill: q.skill,
          stemEn: q.stemEn,
          correctOptionText: `${String.fromCharCode(65 + q.correctIndex)}. ${q.options[q.correctIndex]}`,
          explanationZh: q.explanationZh,
          wrongCount: info.count,
          affectedStudents: info.users.size,
        };
      })
      .filter((x): x is WeakQuestionStat => x !== null)
      .sort((a, b) => b.wrongCount - a.wrongCount || b.affectedStudents - a.affectedStudents)
      .slice(0, 15);

    return { totals, topWeak };
  }, [profiles, submissions]);

  // If Firebase is configured, require verified Admin login
  if (isFirebaseConfigured && !authChecked) {
    return (
      <div className="surface-card rounded-2xl p-12 text-center text-sm text-[var(--text-muted)]">
        正在驗證教官管理員權限…
      </div>
    );
  }

  if (isFirebaseConfigured && !isAdmin) {
    return (
      <div className="mx-auto max-w-md space-y-5 py-8">
        <section className="surface-card rounded-2xl border-2 border-gold-500/40 p-6 shadow-lg space-y-5">
          <div className="text-center space-y-2">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#0a1e3d] text-gold-300 ring-1 ring-gold-400/50">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-extrabold text-[var(--text-primary)]">
              教官／管理員登入
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              僅限授權之教官帳號查閱學員進度、測驗成績與匯出報表。
            </p>
          </div>

          <form onSubmit={handleInstructorLogin} className="space-y-3.5">
            <div>
              <label htmlFor="admin-email" className="mb-1 block text-xs font-bold">
                教官 Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="instructor@example.com"
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label htmlFor="admin-pass" className="mb-1 block text-xs font-bold">
                密碼
              </label>
              <input
                id="admin-pass"
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm"
              />
            </div>

            {authError && (
              <div role="alert" className="badge-danger rounded-lg p-3 text-xs leading-relaxed">
                {authError}
              </div>
            )}

            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl bg-[#0a1e3d] py-2.5 text-sm font-bold text-gold-300 hover:bg-[#143566] disabled:opacity-60 cursor-pointer"
            >
              {authLoading ? '驗證中…' : '登入教官成效後台'}
            </button>
          </form>

          {fbUser && !fbUser.isAnonymous && (
            <div className="surface-elevated rounded-lg p-3 text-[11px] space-y-1">
              <p className="font-bold text-[var(--text-primary)]">目前登入：{fbUser.email}</p>
              <p className="font-mono text-[var(--text-muted)] break-all">UID: {fbUser.uid}</p>
              <button
                type="button"
                onClick={() => signOutInstructor()}
                className="mt-1 text-xs font-semibold text-rose-500 hover:underline cursor-pointer"
              >
                登出切換帳號
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  const maxBucket = Math.max(1, ...eclBuckets.map((b) => b.count));

  // Radar coords for school-wide weakness
  const rCx = 135;
  const rCy = 105;
  const rMax = 64;
  const schoolRadar = SKILL_META.map((sk, i) => {
    const stat = weaknessData.totals[sk.key];
    const ratio = stat.total ? stat.correct / stat.total : 0;
    const angle = (Math.PI / 2) * i - Math.PI / 2;
    return {
      key: sk.key,
      label: sk.label,
      pctVal: Math.round(ratio * 100),
      correct: stat.correct,
      total: stat.total,
      x: rCx + Math.cos(angle) * rMax * Math.max(0.08, ratio),
      y: rCy + Math.sin(angle) * rMax * Math.max(0.08, ratio),
      lx: rCx + Math.cos(angle) * (rMax + 18),
      ly: rCy + Math.sin(angle) * (rMax + 18),
      anchor: (i === 1 ? 'start' : i === 3 ? 'end' : 'middle') as 'start' | 'end' | 'middle',
    };
  });

  return (
    <div className="space-y-6">
      {!isFirebaseConfigured && (
        <p role="note" className="badge-danger rounded-xl px-4 py-3 text-sm font-bold">
          示範資料，非真實學員：以下姓名、學號與成績都是虛構，只有標「本機實測」的是這台裝置的登記資料。匯出的 CSV 也會標明資料來源。
        </p>
      )}
      {/* Header Banner */}
      <section className="rounded-2xl border border-gold-500/45 bg-gradient-to-br from-[#061327] via-[#0a1e3d] to-[#163a6e] p-6 text-white shadow-lg">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-gold-400/40 bg-gold-500/15 px-3 py-0.5 text-xs font-semibold text-gold-300">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {isFirebaseConfigured ? 'Firebase Cloud Live Analytics' : '本機示範模式'}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              {schoolConfig.schoolName} · 教官成效統計後台
            </h1>
            <p className="text-xs text-slate-200 sm:text-sm">
              掌握各班隊修課完成率、ECL 達標分布（門檻 <strong>{schoolConfig.eclPassThreshold} 分</strong>）、落後預警名單與全體試題弱項熱點。
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isFirebaseConfigured ? (
              <>
                <button
                  type="button"
                  onClick={loadCloudData}
                  disabled={dataLoading}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 min-h-9 py-2 text-xs font-bold hover:bg-white/20 cursor-pointer"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${dataLoading ? 'animate-spin' : ''}`} />
                  <span>重新整理</span>
                </button>
                <button
                  type="button"
                  onClick={() => signOutInstructor()}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/50 bg-rose-500/20 px-3.5 min-h-9 py-2 text-xs font-bold text-rose-100 hover:bg-rose-500/30 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>登出教官</span>
                </button>
              </>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-gold-300/40 bg-black/25 px-3 py-2 text-xs text-gold-200">
                <Cloud className="h-4 w-4" />
                <span>綁定 Firebase 後自動切換真實多生雲端資料</span>
              </span>
            )}
          </div>
        </div>

        {!isFirebaseConfigured && (
          <p className="mt-3 rounded-xl border border-gold-400/30 bg-gold-500/10 px-3.5 py-2 text-xs text-gold-100">
            提示：你在本機「學員登記」並完成測驗後，自己的即時成績會自動併入上方統計與名單（標記為「本機實測」）。綁定雲端步驟請見專案 <code>docs/FIREBASE_SETUP.md</code>。
          </p>
        )}

        {dataError && (
          <p className="mt-3 rounded-xl border border-rose-400/40 bg-rose-500/20 px-3.5 py-2 text-xs text-rose-100">
            {dataError}
          </p>
        )}
      </section>

      {/* Console Tabs */}
      <div
        role="tablist"
        aria-label="教官後台分析分頁"
        className="surface-card flex flex-wrap gap-1.5 rounded-xl p-1.5"
      >
        {[
          { id: 'overview' as const, label: '班隊總覽', icon: BarChart3 },
          { id: 'roster' as const, label: `學員明細與預警 (${schoolStats.riskCount})`, icon: Users },
          { id: 'weakness' as const, label: '全體弱項與 Top 15 錯題', icon: Target },
          { id: 'settings' as const, label: '設定與報表匯出', icon: Settings },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={`inline-flex flex-1 min-w-[140px] items-center justify-center gap-1.5 rounded-lg px-3 min-h-9 py-2 text-xs font-bold transition cursor-pointer ${
              tab === id
                ? 'bg-[#0a1e3d] text-gold-300 shadow-sm'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]'
            }`}
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* TAB 1: Cohort Overview */}
      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[
              { label: '已登記學員', value: `${schoolStats.totalStudents}`, unit: '人', tone: 'text-[var(--accent-navy)]' },
              { label: '7 日活躍人數', value: `${schoolStats.active7d}`, unit: '人', tone: 'text-[var(--success-text)]' },
              { label: '平均修課完成率', value: `${schoolStats.avgLessonPct}`, unit: '%', tone: 'text-[var(--teal-accent)]' },
              { label: '全體平均 ECL', value: `${schoolStats.avgEcl}`, unit: '分', tone: 'text-[var(--accent-gold)]' },
              { label: `達標率 (≥${schoolConfig.eclPassThreshold})`, value: `${schoolStats.passRate}`, unit: `%`, tone: 'text-[light-dark(#0369a1,#38bdf8)]' },
              { label: '需關注預警', value: `${schoolStats.riskCount}`, unit: '人', tone: 'text-[var(--danger-text)]' },
            ].map((kpi) => (
              <div key={kpi.label} className="surface-card rounded-xl p-4 shadow-sm">
                <p className="text-[11px] font-bold text-[var(--text-muted)]">{kpi.label}</p>
                <p className={`mt-1.5 font-mono text-2xl font-extrabold ${kpi.tone}`}>
                  {kpi.value}
                  <span className="ml-1 text-xs font-medium text-[var(--text-muted)]">{kpi.unit}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {trackBreakdown.map((tk) => (
              <div key={tk.id} className="surface-card rounded-xl p-4 shadow-sm space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${tk.badge}`}>
                    {tk.label}
                  </span>
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {schoolStats.totalStudents ? Math.round((tk.count / schoolStats.totalStudents) * 100) : 0}%
                  </span>
                </div>
                <p className="font-mono text-2xl font-extrabold text-[var(--text-primary)]">
                  {tk.count} <span className="text-xs font-medium text-[var(--text-muted)]">人</span>
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">{tk.range}</p>
                <p className="font-mono text-[11px] text-[var(--text-muted)]">
                  前測均分 {tk.avgPlacement ?? '—'} → 最新均分 {tk.avgLatest ?? '—'}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            {/* Cohort Comparison Table */}
            <div
              tabIndex={0}
              role="region"
              aria-labelledby="cohort-table-caption"
              className="table-wrapper scroller"
            >
              <table className="alc-table">
                <caption id="cohort-table-caption">
                  各班隊學習成效比較（依平均 ECL 排序）
                </caption>
                <thead>
                  <tr>
                    <th scope="col">班隊</th>
                    <th scope="col">人數</th>
                    <th scope="col">平均修課</th>
                    <th scope="col">平均單字</th>
                    <th scope="col">平均 ECL</th>
                    <th scope="col">達標率</th>
                    <th scope="col">預警</th>
                  </tr>
                </thead>
                <tbody>
                  {cohortRows.map((row) => (
                    <tr key={row.cohort}>
                      <th scope="row">{row.cohort}</th>
                      <td data-label="人數" className="font-mono">{row.count}</td>
                      <td data-label="平均修課" className="font-mono">{row.avgProg}%</td>
                      <td data-label="平均單字" className="font-mono">{row.avgVocab}</td>
                      <td data-label="平均 ECL">
                        <span className="font-mono font-extrabold text-[var(--accent-gold)]">
                          {row.avgEcl}
                        </span>
                      </td>
                      <td data-label="達標率" className="font-mono">{row.passRate}%</td>
                      <td data-label="預警">
                        {row.riskCnt > 0 ? (
                          <span className="badge-danger rounded-full px-2 py-0.5 font-mono text-[11px] font-bold">
                            {row.riskCnt} 人
                          </span>
                        ) : (
                          <span className="badge-success rounded-full px-2 py-0.5 text-[11px] font-bold">
                            全員穩定
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* ECL Score Distribution SVG Bar Chart */}
            <section className="surface-card rounded-xl p-5 shadow-sm flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[var(--accent-gold)]" />
                  <h2 className="text-sm font-extrabold text-[var(--text-primary)]">
                    全體最新 ECL 分數分布圖
                  </h2>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  已測 {schoolStats.testedCount} 人
                </span>
              </div>

              <svg viewBox="0 0 360 195" className="w-full" role="img" aria-label="ECL 分數分布直方圖">
                {[0, 0.5, 1].map((t) => {
                  const y = 155 - t * 120;
                  return (
                    <line
                      key={t}
                      x1="28"
                      y1={y}
                      x2="348"
                      y2={y}
                      stroke="currentColor"
                      strokeOpacity="0.12"
                      strokeDasharray="3 3"
                    />
                  );
                })}
                {eclBuckets.map((b, i) => {
                  const barW = 36;
                  const gap = 16;
                  const x = 36 + i * (barW + gap);
                  const h = Math.max(2, (b.count / maxBucket) * 120);
                  const y = 155 - h;
                  return (
                    <g key={b.label}>
                      <rect x={x} y={y} width={barW} height={h} rx="6" fill={b.color} />
                      <text
                        x={x + barW / 2}
                        y={y - 6}
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="11"
                        fontWeight="700"
                      >
                        {b.count}
                      </text>
                      <text
                        x={x + barW / 2}
                        y="175"
                        textAnchor="middle"
                        fill="currentColor"
                        fontSize="10"
                        opacity="0.75"
                      >
                        {b.label}
                      </text>
                    </g>
                  );
                })}
              </svg>

              <p className="text-[11px] text-[var(--text-muted)]">
                目前設定及格門檻為 <strong className="text-[var(--accent-gold)]">{schoolConfig.eclPassThreshold} 分</strong>，達標人數為{' '}
                <strong>{schoolStats.passCount} / {schoolStats.testedCount}</strong> 人。
              </p>
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: Student Roster & At-Risk Alerts */}
      {tab === 'roster' && (
        <div className="space-y-4">
          <section className="surface-card rounded-xl p-4 shadow-sm grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[var(--text-muted)]" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="搜尋學號或姓名..."
                aria-label="搜尋學員"
                className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] pl-9 pr-3 py-2 text-xs"
              />
            </div>

            <select
              value={cohortFilter}
              onChange={(e) => setCohortFilter(e.target.value)}
              aria-label="篩選班隊"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold"
            >
              <option value="ALL">全部班隊（{profiles.length} 人）</option>
              {allCohorts.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={trackFilter}
              onChange={(e) => setTrackFilter(e.target.value as typeof trackFilter)}
              aria-label="篩選分級班別"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold"
            >
              <option value="ALL">全部分級（初／儲／精）</option>
              <option value="basic">初級班（B1–12｜20–40）</option>
              <option value="reserve">儲備班（B13–18｜35–60）</option>
              <option value="advanced">精進班（B19–30｜65–79+）</option>
              <option value="unassigned">尚未分級</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              aria-label="排序方式"
              className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold"
            >
              <option value="ecl-asc">ECL 低 → 高（優先關懷）</option>
              <option value="ecl-desc">ECL 高 → 低（排行）</option>
              <option value="progress">修課進度高 → 低</option>
              <option value="active">最近活躍優先</option>
            </select>

            <label className="surface-elevated flex items-center gap-2 rounded-lg px-3 min-h-9 py-2 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={atRiskOnly}
                onChange={(e) => setAtRiskOnly(e.target.checked)}
                className="h-4 w-4"
              />
              <span className="text-[var(--danger-text)]">
                僅顯示預警名單
              </span>
            </label>
          </section>

          <div
            tabIndex={0}
            role="region"
            aria-labelledby="roster-table-caption"
            className="table-wrapper scroller"
          >
            <table className="alc-table">
              <caption id="roster-table-caption">
                學員個別學習明細（符合 {filteredRoster.length} 人，點擊列首展開個人弱項與歷次測驗）
              </caption>
              <thead>
                <tr>
                  <th scope="col">姓名 / 學號</th>
                  <th scope="col">班隊</th>
                  <th scope="col">分級班別</th>
                  <th scope="col">修課 ({TOTAL_LESSONS})</th>
                  <th scope="col">實作操練</th>
                  {VIDEO_BOOKS.length > 0 && <th scope="col">影片</th>}
                  <th scope="col">精通單字</th>
                  <th scope="col">前測 → 最新</th>
                  <th scope="col">最後活躍</th>
                  <th scope="col">狀態</th>
                </tr>
              </thead>
              <tbody>
                {filteredRoster.map((p) => {
                  const reasons = getRiskReasons(p);
                  const isOpen = expandedUid === p.ownerUid;
                  const studentSubs = submissions.filter((s) => s.ownerUid === p.ownerUid);
                  return (
                    <Fragment key={p.ownerUid}>
                      <tr>
                        <th scope="row">
                          <button
                            type="button"
                            onClick={() => setExpandedUid(isOpen ? null : p.ownerUid)}
                            className="flex items-center gap-2 text-left cursor-pointer"
                          >
                            {isOpen ? (
                              <ChevronUp className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
                            ) : (
                              <ChevronDown className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
                            )}
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="font-bold">{p.displayName}</span>
                                {p.source === 'demo' && (
                                  <span className="rounded bg-[var(--bg-elevated)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--text-secondary)]">
                                    示範
                                  </span>
                                )}
                                {p.source === 'local' && (
                                  <span className="badge-gold rounded px-1.5 py-0.5 text-[11px] font-bold">
                                    本機實測
                                  </span>
                                )}
                              </div>
                              <div className="font-mono text-[11px] text-[var(--text-muted)]">
                                {p.studentId}
                              </div>
                            </div>
                          </button>
                        </th>
                        <td data-label="班隊" className="text-xs font-semibold">
                          {p.classCohort}
                        </td>
                        <td data-label="分級班別">
                          {p.assignedTrack ? (
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-bold whitespace-nowrap ${TRACK_META[p.assignedTrack].badgeClass}`}
                            >
                              {TRACK_META[p.assignedTrack].labelZh}
                            </span>
                          ) : (
                            <span className="text-[11px] text-[var(--text-muted)]">未分級</span>
                          )}
                        </td>
                        <td data-label="修課進度" className="font-mono text-xs">
                          {p.completedLessonsCount}/{TOTAL_LESSONS} (
                          {Math.round((p.completedLessonsCount / TOTAL_LESSONS) * 100)}%)
                        </td>
                        <td data-label="實作操練" className="font-mono text-xs font-semibold text-[var(--teal-accent)]">
                          {p.practiceCompletedCount} 項
                        </td>
                        {VIDEO_BOOKS.length > 0 && (
                          <td data-label="影片" className="font-mono text-xs">
                            {p.completedVideos.length}/{VIDEO_BOOKS.length}
                          </td>
                        )}
                        <td data-label="精通單字" className="font-mono text-xs">
                          {p.masteredVocabCount}
                        </td>
                        <td data-label="前測 → 最新" className="font-mono text-xs font-bold whitespace-nowrap">
                          <span className="text-[var(--text-muted)]">
                            {p.placementScore ?? '—'}
                          </span>
                          <span className="mx-1 text-[var(--text-muted)]">→</span>
                          <span
                            className={
                              p.latestEclEstimate === null
                                ? 'text-[var(--text-muted)]'
                                : p.latestEclEstimate >= schoolConfig.eclPassThreshold
                                ? 'text-[var(--success-text)]'
                                : 'text-[var(--danger-text)]'
                            }
                          >
                            {p.latestEclEstimate ?? '—'}
                          </span>
                        </td>
                        <td data-label="最後活躍" className="font-mono text-xs whitespace-nowrap">
                          {daysSince(p.lastActiveAt) === 0
                            ? '今天'
                            : `${daysSince(p.lastActiveAt)} 天前`}
                        </td>
                        <td data-label="狀態">
                          {reasons.length > 0 ? (
                            <div className="flex flex-wrap gap-1">
                              {reasons.map((r) => (
                                <span
                                  key={r}
                                  className="badge-danger inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] font-bold"
                                >
                                  <AlertTriangle className="h-2.5 w-2.5" />
                                  {r}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="badge-success inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-bold">
                              <CheckCircle2 className="h-3 w-3" />
                              穩定達標
                            </span>
                          )}
                        </td>
                      </tr>
                      {isOpen && (
                        <tr key={`${p.ownerUid}-detail`}>
                          <td colSpan={VIDEO_BOOKS.length > 0 ? 10 : 9} className="!bg-[var(--bg-elevated)] !p-4">
                            <div className="grid gap-4 md:grid-cols-2 text-xs">
                              <div className="space-y-2">
                                <p className="font-bold text-[var(--accent-navy)]">
                                  四維度累積正確率
                                </p>
                                <div className="grid grid-cols-2 gap-2">
                                  {SKILL_META.map(({ key, label }) => {
                                    const s = p.skillStats[key];
                                    return (
                                      <div key={key} className="surface-card rounded-lg p-2.5">
                                        <p className="text-[11px] text-[var(--text-muted)]">{label}</p>
                                        <p className="font-mono text-sm font-extrabold">
                                          {pct(s.correct, s.total)}%{' '}
                                          <span className="text-[11px] font-normal text-[var(--text-muted)]">
                                            ({s.correct}/{s.total})
                                          </span>
                                        </p>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="font-bold text-[var(--accent-navy)]">
                                  最近測驗紀錄（共 {studentSubs.length} 筆）
                                </p>
                                {studentSubs.length === 0 ? (
                                  <p className="text-[var(--text-muted)]">尚無提交的測驗紀錄。</p>
                                ) : (
                                  <div className="space-y-1.5">
                                    {studentSubs.slice(0, 4).map((sub) => (
                                      <div
                                        key={sub.id}
                                        className="surface-card flex items-center justify-between rounded-lg px-3 py-2"
                                      >
                                        <span className="truncate font-semibold">{sub.mode}</span>
                                        <span className="ml-2 shrink-0 font-mono font-bold text-[var(--accent-gold)]">
                                          {sub.eclEstimate}分 ({sub.correctCount}/{sub.totalQuestions})
                                        </span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: School-wide Weakness & Top 15 Missed Questions */}
      {tab === 'weakness' && (
        <div className="space-y-6">
          <section className="surface-card rounded-2xl p-5 shadow-sm grid gap-6 md:grid-cols-[260px_minmax(0,1fr)] items-center">
            <svg viewBox="0 0 270 210" className="w-full max-w-[260px] mx-auto" role="img" aria-label="全體四維度正確率雷達圖">
              {[0.25, 0.5, 0.75, 1].map((scale) => (
                <polygon
                  key={scale}
                  points={`${rCx},${rCy - rMax * scale} ${rCx + rMax * scale},${rCy} ${rCx},${rCy + rMax * scale} ${rCx - rMax * scale},${rCy}`}
                  fill="none"
                  stroke="rgba(200,160,62,0.35)"
                  strokeWidth="1"
                />
              ))}
              <line x1={rCx} y1={rCy - rMax} x2={rCx} y2={rCy + rMax} stroke="currentColor" strokeOpacity="0.18" />
              <line x1={rCx - rMax} y1={rCy} x2={rCx + rMax} y2={rCy} stroke="currentColor" strokeOpacity="0.18" />
              <polygon
                points={schoolRadar.map((pt) => `${pt.x},${pt.y}`).join(' ')}
                fill="rgba(200,160,62,0.32)"
                stroke="#c8a03e"
                strokeWidth="2.5"
              />
              {schoolRadar.map((pt) => (
                <g key={pt.key}>
                  <circle cx={pt.x} cy={pt.y} r="3.5" fill="#c8a03e" />
                  <text
                    x={pt.lx}
                    y={pt.ly}
                    textAnchor={pt.anchor}
                    dominantBaseline="middle"
                    fill="currentColor"
                    fontSize="11"
                    fontWeight="700"
                  >
                    {pt.label}
                  </text>
                </g>
              ))}
            </svg>

            <div className="space-y-3">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                全體四大測驗維度弱項分析
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {schoolRadar.map((pt) => (
                  <div key={pt.key} className="surface-elevated rounded-xl p-3 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold">
                      <span>{pt.label}</span>
                      <span className="font-mono text-[var(--accent-gold)]">
                        {pt.pctVal}% ({pt.correct}/{pt.total})
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#102b54] to-[#c8a03e]"
                        style={{ width: `${pt.pctVal}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                教學建議：可優先針對全體正確率最低的維度，安排於課堂進行 ALC 句型替換口說與限時測驗補強。
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[var(--text-primary)]">
                全體最常錯 Top {weaknessData.topWeak.length} 題排行榜
              </h2>
              <button
                type="button"
                onClick={() => exportWeakQuestionsCsv(weaknessData.topWeak, !isFirebaseConfigured)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-gold-500/50 px-3 min-h-9 py-1.5 text-xs font-bold text-[var(--accent-gold)] hover:bg-[var(--gold-badge-bg)] cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>匯出錯題分析 CSV</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {weaknessData.topWeak.map((w, idx) => (
                <article key={w.questionId} className="surface-card rounded-xl p-4 space-y-1.5 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                        #{idx + 1}
                      </span>
                      <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px] font-bold uppercase">
                        Book {w.bookId} · {w.skill}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {w.questionId}
                      </span>
                    </div>
                    <span className="badge-danger rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold">
                      錯 {w.wrongCount} 次 · {w.affectedStudents} 人
                    </span>
                  </div>
                  <p lang="en" className="text-sm font-bold text-[var(--text-primary)]">{w.stemEn}</p>
                  <p className="text-xs text-[var(--success-text)] font-semibold">
                    正解：{w.correctOptionText}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{w.explanationZh}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 4: School Settings & Report Exports */}
      {tab === 'settings' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="surface-card rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              一鍵匯出學習成效報表（Excel 相容 UTF-8 BOM）
            </h2>
            <div className="space-y-3">
              <button
                type="button"
                onClick={() =>
                  exportSchoolRosterCsv(filteredRoster, schoolConfig.eclPassThreshold, cohortFilter)
                }
                className="surface-elevated flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-5 w-5 text-[var(--success-text)]" />
                  <div>
                    <p className="text-sm font-bold">匯出學員成效總表 CSV</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      含班隊、學號、修課率、單字數、ECL、達標狀態與四維度正確率（{filteredRoster.length} 人）
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => exportExamSubmissionsCsv(submissions, cohortFilter)}
                className="surface-elevated flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-5 w-5 text-[light-dark(#0369a1,#38bdf8)]" />
                  <div>
                    <p className="text-sm font-bold">匯出歷次測驗明細 CSV</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      共 {submissions.length} 筆不可竄改之測驗提交紀錄與答錯題號清單
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => exportWeakQuestionsCsv(weaknessData.topWeak, !isFirebaseConfigured)}
                className="surface-elevated flex w-full items-center justify-between rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <FileSpreadsheet className="h-5 w-5 text-[var(--accent-gold)]" />
                  <div>
                    <p className="text-sm font-bold">匯出 Top 15 弱項錯題分析 CSV</p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      供教研會議檢討題幹、錯誤人次與文法解析使用
                    </p>
                  </div>
                </div>
                <Download className="h-4 w-4 text-[var(--accent-gold)] shrink-0" />
              </button>
            </div>
          </section>

          <form onSubmit={handleSaveSettings} className="surface-card rounded-2xl p-5 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-[var(--text-primary)]">
              參數與班隊清單設定
            </h2>

            <div className="space-y-1.5">
              <label htmlFor="cfg-school" className="text-xs font-bold">學習群組名稱</label>
              <input
                id="cfg-school"
                type="text"
                required
                value={cfgName}
                onChange={(e) => setCfgName(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="space-y-1.5">
                <label htmlFor="cfg-threshold" className="text-xs font-bold">
                  ECL 達標及格線
                </label>
                <input
                  id="cfg-threshold"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={cfgThreshold}
                  onChange={(e) => setCfgThreshold(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="cfg-reserve" className="text-xs font-bold">
                  儲備班前測門檻
                </label>
                <input
                  id="cfg-reserve"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={cfgReserveCutoff}
                  onChange={(e) => setCfgReserveCutoff(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-sm"
                />
                <p className="text-[11px] text-[var(--text-muted)]">預設 35（對應 35–60）</p>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="cfg-advanced" className="text-xs font-bold">
                  精進班前測門檻
                </label>
                <input
                  id="cfg-advanced"
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={cfgAdvancedCutoff}
                  onChange={(e) => setCfgAdvancedCutoff(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-sm"
                />
                <p className="text-[11px] text-[var(--text-muted)]">預設 65（對應 65–79 含以上）</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cfg-cohorts" className="text-xs font-bold">
                班隊清單（每行一個）
              </label>
              <textarea
                id="cfg-cohorts"
                rows={6}
                value={cfgCohortsText}
                onChange={(e) => setCfgCohortsText(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm"
              />
            </div>

            {saveNotice && (
              <div role="status" className="badge-success rounded-lg px-3.5 py-2 text-xs font-semibold">
                {saveNotice}
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0a1e3d] py-2.5 text-xs font-extrabold text-gold-300 hover:bg-[#143566] cursor-pointer"
            >
              儲存設定
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
