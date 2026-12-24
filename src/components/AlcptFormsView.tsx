import { useEffect, useMemo, useRef, useState } from 'react';
import { Archive, CheckCircle2, Clock, Play, RotateCcw, Shuffle, Volume2, XCircle } from 'lucide-react';
import { ALCPT_HISTORY_KEY } from '../lib/alcpt';
import type { SpeechRate } from '../types/curriculum';
import { speakText, stopSpeaking } from '../utils/speech';

/**
 * ALCPT 歷屆題本（僅限本機）
 * 題庫位於 src/private/alcpt/（已加入 .gitignore，不會進入 Git 與 GitHub Pages）。
 * 只在 npm run dev 載入；npm run build 一律不打包題本，頁面只顯示「未偵測到本機題庫」提示。
 */
type Section = 'listening' | 'grammar' | 'reading';
interface AlcptQuestion {
  n: number;
  section: Section;
  stem: string;
  passage?: string;
  options: string[];
  answer: number;
}
interface AlcptForm {
  form: number;
  questions: AlcptQuestion[];
}
interface TaggedQ extends AlcptQuestion {
  form: number;
}

const formLoaders = (
  import.meta.env.DEV ? import.meta.glob('../private/alcpt/form-*.json', { import: 'default' }) : {}
) as Record<string, () => Promise<AlcptForm>>;
const AVAILABLE_FORMS = Object.keys(formLoaders)
  .map((p) => Number(p.match(/form-(\d+)\.json$/)?.[1]))
  .filter((n) => Number.isFinite(n))
  .sort((a, b) => a - b);
// 36、37 來源排版損毀，預設不開放
const BLOCKED_FORMS = new Set([36, 37]);
const USABLE_FORMS = AVAILABLE_FORMS.filter((f) => !BLOCKED_FORMS.has(f));

const TRACK_FORMS: Record<'basic' | 'reserve' | 'advanced', { label: string; test: (f: number) => boolean }> = {
  basic: { label: '初級班（Form 1–20）', test: (f) => f <= 20 },
  reserve: { label: '儲備班（Form 21–45）', test: (f) => f >= 21 && f <= 45 },
  advanced: { label: '精進班（Form 46–70）', test: (f) => f >= 46 },
};
const SECTION_LABEL: Record<Section, string> = { listening: '聽力', grammar: '文法', reading: '閱讀' };
const LETTERS = ['A', 'B', 'C', 'D'];
const FORM_SECONDS = 60 * 60;

interface HistoryItem {
  at: string;
  label: string;
  total: number;
  correct: number;
  ecl: number;
}

function loadHistory(): HistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem(ALCPT_HISTORY_KEY) ?? '[]') as HistoryItem[];
  } catch {
    return [];
  }
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

async function loadForm(n: number): Promise<TaggedQ[]> {
  const key = Object.keys(formLoaders).find((p) => p.endsWith(`form-${String(n).padStart(3, '0')}.json`));
  if (!key) return [];
  const data = await formLoaders[key]();
  return data.questions.map((q) => ({ ...q, form: data.form }));
}

interface Props {
  speechRate: SpeechRate;
}

export function AlcptFormsView({ speechRate }: Props) {
  const [formNo, setFormNo] = useState<number>(USABLE_FORMS[0] ?? 1);
  const [track, setTrack] = useState<'basic' | 'reserve' | 'advanced'>('basic');
  const [section, setSection] = useState<Section | 'all'>('all');
  const [drillCount, setDrillCount] = useState(20);
  const [questions, setQuestions] = useState<TaggedQ[] | null>(null);
  const [label, setLabel] = useState('');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [idx, setIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(FORM_SECONDS);
  const [timed, setTimed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>(loadHistory);
  const submittedRef = useRef(false);

  const result = useMemo(() => {
    if (!questions || !submitted) return null;
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const bySection = (['listening', 'grammar', 'reading'] as Section[])
      .map((s) => {
        const qs = questions.map((q, i) => ({ q, i })).filter((x) => x.q.section === s);
        return { s, total: qs.length, ok: qs.filter((x) => answers[x.i] === x.q.answer).length };
      })
      .filter((x) => x.total > 0);
    return { correct, total: questions.length, ecl: Math.round((correct / questions.length) * 100), bySection };
  }, [questions, answers, submitted]);

  const submit = () => {
    if (!questions || submittedRef.current) return;
    submittedRef.current = true;
    stopSpeaking();
    const correct = questions.filter((q, i) => answers[i] === q.answer).length;
    const item: HistoryItem = {
      at: new Date().toISOString(),
      label,
      total: questions.length,
      correct,
      ecl: Math.round((correct / questions.length) * 100),
    };
    const next = [item, ...history].slice(0, 30);
    setHistory(next);
    localStorage.setItem(ALCPT_HISTORY_KEY, JSON.stringify(next));
    setSubmitted(true);
  };

  useEffect(() => {
    if (!questions || submitted || !timed) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          window.clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [questions, submitted, timed]);

  useEffect(() => {
    if (timed && questions && !submitted && secondsLeft === 0) submit();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft]);

  useEffect(() => () => stopSpeaking(), []);

  const begin = (qs: TaggedQ[], lbl: string, withTimer: boolean) => {
    submittedRef.current = false;
    setQuestions(qs);
    setLabel(lbl);
    setAnswers({});
    setIdx(0);
    setSubmitted(false);
    setTimed(withTimer);
    setSecondsLeft(FORM_SECONDS);
  };

  const startForm = async () => {
    setLoading(true);
    const qs = await loadForm(formNo);
    setLoading(false);
    if (qs.length) begin(qs, `ALCPT Form ${formNo}`, true);
  };

  const startDrill = async () => {
    setLoading(true);
    const forms = USABLE_FORMS.filter(TRACK_FORMS[track].test);
    const pickForms = shuffle(forms).slice(0, 12);
    const pool = (await Promise.all(pickForms.map(loadForm))).flat().filter((q) => section === 'all' || q.section === section);
    setLoading(false);
    const qs = shuffle(pool).slice(0, drillCount);
    if (qs.length) begin(qs, `${TRACK_FORMS[track].label} 隨機練習`, false);
  };

  if (AVAILABLE_FORMS.length === 0) {
    return (
      <div className="surface-card mx-auto max-w-2xl rounded-2xl p-8 text-center space-y-3">
        <Archive className="mx-auto h-10 w-10 text-gold-400" />
        <h1 className="text-xl font-extrabold text-[var(--text-primary)]">ALCPT 歷屆題本（本機限定）</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          未偵測到本機題庫。歷屆試題僅存在於本機專案的 src/private/alcpt/，不會上傳至 GitHub 或公開網站。
          請在本機執行 npm run parse:alcpt 產生題庫後，以 npm run dev 開啟。
        </p>
      </div>
    );
  }

  const q = questions?.[idx];
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <header className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-extrabold text-[var(--text-primary)]">
          <Archive className="h-6 w-6 text-gold-400" /> ALCPT 歷屆題本
          <span className="badge-teal rounded px-2 py-0.5 font-mono text-[11px]">本機限定</span>
        </h1>
        <p className="text-xs text-[var(--text-secondary)]">
          可用 Form {USABLE_FORMS.length} 份（Form 36、37 來源損毀暫不開放）。預估 ECL 以答對率換算，僅供參考。
        </p>
      </header>

      {!questions && (
        <section className="grid gap-4 md:grid-cols-2">
          <article className="surface-card rounded-2xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-[var(--text-primary)]">
              <Clock className="h-4 w-4" /> 整份 Form 計時作答
            </h2>
            <select
              value={formNo}
              onChange={(e) => setFormNo(Number(e.target.value))}
              aria-label="選擇 Form"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              {USABLE_FORMS.map((f) => (
                <option key={f} value={f}>
                  Form {f}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-[var(--text-secondary)]">限時 60 分鐘，逾時自動交卷。</p>
            <button onClick={startForm} disabled={loading} className="btn-gold flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold">
              <Play className="h-3.5 w-3.5" /> {loading ? '載入中…' : '開始整份作答'}
            </button>
          </article>

          <article className="surface-card rounded-2xl p-5 space-y-3">
            <h2 className="flex items-center gap-2 font-extrabold text-[var(--text-primary)]">
              <Shuffle className="h-4 w-4" /> 依班別隨機練習（標記 Form 與題號）
            </h2>
            <select
              value={track}
              onChange={(e) => setTrack(e.target.value as typeof track)}
              aria-label="選擇班別"
              className="w-full rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
            >
              {Object.entries(TRACK_FORMS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v.label}
                </option>
              ))}
            </select>
            <div className="flex gap-2">
              <select
                value={section}
                onChange={(e) => setSection(e.target.value as Section | 'all')}
                aria-label="選擇題型"
                className="w-1/2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                <option value="all">全部題型</option>
                <option value="listening">聽力（文字題幹）</option>
                <option value="grammar">文法</option>
                <option value="reading">閱讀</option>
              </select>
              <select
                value={drillCount}
                onChange={(e) => setDrillCount(Number(e.target.value))}
                aria-label="題數"
                className="w-1/2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 min-h-9 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                {[10, 20, 30, 50].map((n) => (
                  <option key={n} value={n}>
                    {n} 題
                  </option>
                ))}
              </select>
            </div>
            <button onClick={startDrill} disabled={loading} className="btn-gold flex w-full items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold">
              <Shuffle className="h-3.5 w-3.5" /> {loading ? '載入中…' : '開始隨機練習'}
            </button>
          </article>
        </section>
      )}

      {!questions && history.length > 0 && (
        <section className="surface-card rounded-2xl p-5 space-y-2">
          <h2 className="font-extrabold text-[var(--text-primary)]">最近紀錄</h2>
          <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
            {history.slice(0, 8).map((h) => (
              <li key={h.at} className="flex justify-between">
                <span>
                  {new Date(h.at).toLocaleString('zh-TW')}・{h.label}
                </span>
                <span className="font-mono font-bold text-[var(--text-primary)]">
                  {h.correct}/{h.total}・ECL {h.ecl}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {questions && q && !submitted && (
        <section className="surface-card rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-[var(--text-primary)]">
              {label}・第 {idx + 1} / {questions.length} 題（已答 {answeredCount}）
            </span>
            <span className="font-mono text-[var(--text-secondary)]">
              Form {q.form} #{q.n}・{SECTION_LABEL[q.section]}
              {timed && <span className="ml-3 font-bold text-gold-400">{mm}:{ss}</span>}
            </span>
          </div>
          {q.passage && (
            <p className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {q.passage}
            </p>
          )}
          <div className="flex items-start gap-2">
            <p className="flex-1 text-base font-semibold text-[var(--text-primary)]">{q.stem}</p>
            <button
              onClick={() => speakText(q.stem, speechRate)}
              aria-label="朗讀題幹"
              className="rounded-lg border border-[var(--border-strong)] p-2 text-[var(--text-secondary)]"
            >
              <Volume2 className="h-4 w-4" />
            </button>
          </div>
          <div className="grid gap-2">
            {q.options.map((o, oi) => (
              <button
                key={oi}
                onClick={() => setAnswers((a) => ({ ...a, [idx]: oi }))}
                className={`rounded-lg border px-3 py-2 text-left text-sm ${
                  answers[idx] === oi
                    ? 'border-gold-400 bg-gold-400/10 text-[var(--text-primary)]'
                    : 'border-[var(--border-strong)] text-[var(--text-secondary)]'
                }`}
              >
                <span className="mr-2 font-mono font-bold">{LETTERS[oi]}.</span>
                {o}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <button disabled={idx === 0} onClick={() => setIdx(idx - 1)} className="rounded-lg border border-[var(--border-strong)] px-3 min-h-9 py-1.5 text-xs font-bold text-[var(--text-primary)] disabled:opacity-40">
              上一題
            </button>
            {idx < questions.length - 1 ? (
              <button onClick={() => setIdx(idx + 1)} className="btn-gold rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold">
                下一題
              </button>
            ) : (
              <button onClick={submit} className="btn-gold rounded-lg px-3 min-h-9 py-1.5 text-xs font-bold">
                交卷
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                aria-label={`跳至第 ${i + 1} 題`}
                className={`h-6 w-6 rounded text-[11px] font-mono ${
                  i === idx ? 'bg-gold-400 text-black' : answers[i] !== undefined ? 'bg-teal-600/40 text-[var(--text-primary)]' : 'border border-[var(--border-strong)] text-[var(--text-secondary)]'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>
          <button onClick={submit} className="text-[11px] text-[var(--text-secondary)] underline">
            提前交卷
          </button>
        </section>
      )}

      {questions && submitted && result && (
        <section className="space-y-4">
          <div className="surface-card rounded-2xl p-5 space-y-2 text-center">
            <p className="text-xs text-[var(--text-secondary)]">{label}</p>
            <p className="text-3xl font-extrabold text-gold-300">預估 ECL {result.ecl} / 100</p>
            <p className="text-sm text-[var(--text-primary)]">
              答對 {result.correct} / {result.total}
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs text-[var(--text-secondary)]">
              {result.bySection.map((b) => (
                <span key={b.s}>
                  {SECTION_LABEL[b.s]} {b.ok}/{b.total}
                </span>
              ))}
            </div>
            <button
              onClick={() => setQuestions(null)}
              className="btn-gold mx-auto mt-2 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
            >
              <RotateCcw className="h-3.5 w-3.5" /> 返回選單
            </button>
          </div>
          <div className="surface-card rounded-2xl p-5 space-y-3">
            <h2 className="font-extrabold text-[var(--text-primary)]">逐題檢討（僅列錯題與未答）</h2>
            {questions.map((qq, i) =>
              answers[i] === qq.answer ? null : (
                <div key={i} className="space-y-1 border-b border-[var(--border-strong)] pb-3 text-sm">
                  <p className="font-mono text-[11px] text-[var(--text-secondary)]">
                    Form {qq.form} #{qq.n}・{SECTION_LABEL[qq.section]}
                  </p>
                  <p className="font-semibold text-[var(--text-primary)]">{qq.stem}</p>
                  <p className="flex items-center gap-1 text-emerald-500">
                    <CheckCircle2 className="h-3.5 w-3.5" /> {LETTERS[qq.answer]}. {qq.options[qq.answer]}
                  </p>
                  <p className="flex items-center gap-1 text-red-400">
                    <XCircle className="h-3.5 w-3.5" />
                    {answers[i] === undefined ? '未作答' : `${LETTERS[answers[i]]}. ${qq.options[answers[i]]}`}
                  </p>
                </div>
              )
            )}
          </div>
        </section>
      )}
    </div>
  );
}
