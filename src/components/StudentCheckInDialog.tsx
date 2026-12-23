import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Cloud,
  LogOut,
  UserCheck,
  X,
} from 'lucide-react';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import { registerStudentIdentity } from '../services/cloudSync';
import type { SchoolPublicConfig, StudentIdentity } from '../types/analytics';
import type { AppProgressState } from '../types/curriculum';

interface StudentCheckInDialogProps {
  isOpen: boolean;
  onClose: () => void;
  identity: StudentIdentity | null;
  schoolConfig: SchoolPublicConfig;
  progress: AppProgressState;
  onRegistered: (identity: StudentIdentity) => void;
  onUnregister: () => void;
}

export function StudentCheckInDialog({
  isOpen,
  onClose,
  identity,
  schoolConfig,
  progress,
  onRegistered,
  onUnregister,
}: StudentCheckInDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [classCohort, setClassCohort] = useState(
    identity?.classCohort || schoolConfig.cohorts[0] || '官校-115年班甲班'
  );
  const [customCohort, setCustomCohort] = useState('');
  const [useCustomCohort, setUseCustomCohort] = useState(false);
  const [studentId, setStudentId] = useState(identity?.studentId || '');
  const [displayName, setDisplayName] = useState(identity?.displayName || '');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setError(null);
      setSuccessMsg(null);
      const existingCohort = identity?.classCohort;
      if (existingCohort && !schoolConfig.cohorts.includes(existingCohort)) {
        setUseCustomCohort(true);
        setCustomCohort(existingCohort);
      } else {
        setUseCustomCohort(false);
        setClassCohort(existingCohort || schoolConfig.cohorts[0] || '官校-115年班甲班');
      }
      setStudentId(identity?.studentId || '');
      setDisplayName(identity?.displayName || '');
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen, identity, schoolConfig.cohorts]);

  // Safari fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;
    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);
    setSubmitting(true);
    const chosenCohort = useCustomCohort ? customCohort.trim() : classCohort;
    const res = await registerStudentIdentity(
      {
        classCohort: chosenCohort,
        studentId,
        displayName,
      },
      progress
    );
    setSubmitting(false);
    if (!res.ok) {
      setError(res.error);
      return;
    }
    onRegistered(res.identity);
    setSuccessMsg(
      res.identity.mode === 'firebase'
        ? '已完成雲端登記！你的學習進度與測驗成績將自動同步給教官。'
        : '已完成本機示範登記！你可在「教官後台」即時看到自己的統計資料。'
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="checkin-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="app-dialog max-w-lg"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#0a1e3d] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <UserCheck className="h-5 w-5 text-gold-300" />
          <h1 id="checkin-dialog-title" className="text-base font-bold">
            學員登記（班隊・學號・姓名）
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="關閉學員登記視窗"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </form>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 overflow-y-auto p-5 scroller">
        <div
          className={`flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-xs ${
            isFirebaseConfigured ? 'badge-success' : 'badge-gold'
          }`}
        >
          <Cloud className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-0.5">
            <p className="font-bold">
              {isFirebaseConfigured ? 'Firebase 雲端同步已連線' : '目前為本機示範模式'}
            </p>
            <p>
              {isFirebaseConfigured
                ? '官校生與技校學生皆免記密碼，只要輸入班隊、學號與姓名即可自動同步學習進度。'
                : '尚未綁定 Firebase 雲端專案；輸入班隊、學號與姓名即可立即體驗登記與教官後台連動。'}
            </p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label htmlFor="checkin-cohort" className="text-xs font-bold text-[var(--text-primary)]">
              班隊 *
            </label>
            <button
              type="button"
              onClick={() => setUseCustomCohort((prev) => !prev)}
              className="text-[11px] font-semibold text-[var(--accent-gold)] hover:underline cursor-pointer"
            >
              {useCustomCohort ? '改選預設清單' : '自行輸入其他班隊'}
            </button>
          </div>
          {useCustomCohort ? (
            <input
              id="checkin-cohort"
              type="text"
              required
              maxLength={40}
              value={customCohort}
              onChange={(e) => setCustomCohort(e.target.value)}
              placeholder="例如：技校-輪機專班"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          ) : (
            <select
              id="checkin-cohort"
              value={classCohort}
              onChange={(e) => setClassCohort(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              {schoolConfig.cohorts.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="checkin-student-id" className="text-xs font-bold text-[var(--text-primary)]">
              學號 *
            </label>
            <input
              id="checkin-student-id"
              type="text"
              required
              maxLength={30}
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="例如：115108 / T115007"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="checkin-name" className="text-xs font-bold text-[var(--text-primary)]">
              姓名 *
            </label>
            <input
              id="checkin-name"
              type="text"
              required
              maxLength={40}
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="例如：王大明"
              className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-sm text-[var(--text-primary)]"
            />
          </div>
        </div>

        {error && (
          <div role="alert" className="badge-danger rounded-lg px-3.5 py-2 text-xs font-semibold">
            {error}
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="badge-success flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
          {identity ? (
            <button
              type="button"
              onClick={() => {
                onUnregister();
                dialogRef.current?.close();
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 px-3.5 min-h-9 py-2 text-xs font-semibold text-[var(--danger-text)] hover:bg-rose-500/10 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>解除登記（改回訪客）</span>
            </button>
          ) : (
            <span className="text-[11px] text-[var(--text-muted)]">
              免通行碼、免密碼，填寫三欄即可開始
            </span>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-5 py-2.5 text-xs font-extrabold text-navy-950 shadow-sm hover:bg-gold-300 disabled:opacity-60 cursor-pointer"
          >
            <UserCheck className="h-4 w-4" />
            <span>{submitting ? '同步登記中…' : identity ? '更新學籍並同步' : '完成登記並開始同步'}</span>
          </button>
        </div>
      </form>
    </dialog>
  );
}
