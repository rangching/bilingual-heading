import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Eye,
  Headphones,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import type { ListeningItem, SpeechRate } from '../types/curriculum';
import { speakListeningItem, stopSpeaking } from '../utils/speech';

interface ListeningLabPanelProps {
  items: ListeningItem[];
  immersionMode: boolean;
  speechRate: SpeechRate;
  completedIds: string[];
  onCompleteListening: (id: string) => void;
  title?: string;
}

const FORMAT_LABELS: Record<ListeningItem['format'], string> = {
  command: '軍令指令 Command',
  statement: '情境陳述 Statement',
  'short-dialogue': '雙人短對話 Dialogue',
  announcement: '基地廣播 Announcement',
};

export function ListeningLabPanel({
  items,
  immersionMode,
  speechRate,
  completedIds,
  onCompleteListening,
  title = 'ALCPT 實戰聽力專訓室',
}: ListeningLabPanelProps) {
  const [labMode, setLabMode] = useState<'practice' | 'exam'>('practice');
  const [playCounts, setPlayCounts] = useState<Record<string, number>>({});
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [openScripts, setOpenScripts] = useState<Record<string, boolean>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);

  useEffect(() => {
    setPlayCounts({});
    setAnswers({});
    setOpenScripts({});
    setExamSubmitted(false);
    stopSpeaking();
    setPlayingId(null);
  }, [items, labMode]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handlePlay = (item: ListeningItem) => {
    if (playingId === item.id) {
      stopSpeaking();
      setPlayingId(null);
      return;
    }
    const used = playCounts[item.id] ?? 0;
    if (labMode === 'exam' && used >= 1 && !examSubmitted) {
      return;
    }
    setPlayCounts((prev) => ({ ...prev, [item.id]: used + 1 }));
    speakListeningItem(item, speechRate, (isPlaying) => setPlayingId(isPlaying ? item.id : null));
  };

  const handlePick = (item: ListeningItem, optIdx: number) => {
    setAnswers((prev) => ({ ...prev, [item.id]: optIdx }));
    if (labMode === 'practice') {
      onCompleteListening(item.id);
    }
  };

  const handleSubmitExam = () => {
    setExamSubmitted(true);
    for (const item of items) {
      if (answers[item.id] !== undefined) {
        onCompleteListening(item.id);
      }
    }
  };

  const correctCount = items.filter((it) => answers[it.id] === it.correctIndex).length;
  const answeredCount = Object.keys(answers).length;

  return (
    <div className="space-y-5">
      {/* Mode Switcher Header */}
      <section className="surface-card rounded-2xl p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Headphones className="h-5 w-5 text-[var(--accent-gold)]" />
            <h2 className="text-lg font-extrabold text-[var(--text-primary)]">{title}</h2>
          </div>
          <p className="text-xs text-[var(--text-secondary)]">
            {labMode === 'practice'
              ? '練習模式：不限重播次數，作答後可展開雙語逐字稿與關鍵訊號詞。'
              : '仿考模式：模擬真實 ALCPT 考場，每題限聽 1 次，交卷後統一揭曉原文與得分。'}
          </p>
        </div>

        <div className="flex rounded-xl bg-[var(--bg-elevated)] p-1">
          <button
            type="button"
            onClick={() => setLabMode('practice')}
            className={`rounded-lg px-3.5 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
              labMode === 'practice'
                ? 'bg-[#0a1e3d] text-gold-300'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            練習模式（可重播）
          </button>
          <button
            type="button"
            onClick={() => setLabMode('exam')}
            className={`rounded-lg px-3.5 min-h-9 py-1.5 text-xs font-bold transition cursor-pointer ${
              labMode === 'exam'
                ? 'bg-rose-600 text-white'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            仿考模式（限聽 1 次）
          </button>
        </div>
      </section>

      {labMode === 'exam' && examSubmitted && (
        <div className="rounded-2xl border border-gold-500/50 bg-[#0a1e3d] p-5 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-gold-300 font-bold">ALCPT 聽力仿考結果</p>
            <p className="text-2xl font-extrabold">
              答對 {correctCount} / {items.length} 題（
              {Math.round((correctCount / items.length) * 100)} 分）
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPlayCounts({});
              setAnswers({});
              setExamSubmitted(false);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gold-400 px-4 min-h-9 py-2 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>再戰一次</span>
          </button>
        </div>
      )}

      {/* Listening Items */}
      <div className="space-y-4">
        {items.map((item, idx) => {
          const used = playCounts[item.id] ?? 0;
          const isPlaying = playingId === item.id;
          const picked = answers[item.id];
          const answered = picked !== undefined;
          const revealResult =
            (labMode === 'practice' && answered) || (labMode === 'exam' && examSubmitted);
          const locked = labMode === 'exam' && used >= 1 && !examSubmitted && !isPlaying;
          const isDone = completedIds.includes(item.id);
          const showScript = Boolean(openScripts[item.id]);

          return (
            <article key={item.id} className="surface-card rounded-xl p-5 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded bg-[#0a1e3d] px-2 py-0.5 font-mono text-xs font-bold text-gold-300">
                    L{idx + 1}
                  </span>
                  <span className="badge-teal rounded px-2 py-0.5 text-[11px] font-bold">
                    {FORMAT_LABELS[item.format]}
                  </span>
                  {isDone && (
                    <span className="badge-success inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 text-[11px] font-bold">
                      <CheckCircle2 className="h-3 w-3" />
                      已完成
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] text-[var(--text-muted)]">
                    {labMode === 'exam' && !examSubmitted
                      ? `剩餘 ${Math.max(0, 1 - used)} 次`
                      : `已播放 ${used} 次`}
                  </span>
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => handlePlay(item)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 min-h-9 py-2 text-xs font-bold transition cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                      isPlaying
                        ? 'bg-rose-600 text-white'
                        : 'bg-[#0a1e3d] text-gold-300 hover:bg-[#143566]'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="h-3.5 w-3.5 fill-current" />
                        <span>停止</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 fill-current" />
                        <span>{locked ? '已播畢' : used > 0 ? '重播音訊' : '播放聽力'}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Hidden Audio Prompt Bar */}
              <div className="surface-elevated flex items-center gap-3 rounded-xl px-4 py-3 text-xs text-[var(--text-secondary)]">
                <Volume2
                  className={`h-5 w-5 shrink-0 ${
                    isPlaying ? 'text-[var(--accent-gold)] animate-pulse' : 'text-[var(--text-muted)]'
                  }`}
                />
                <span>
                  {isPlaying
                    ? '正在以美式語音朗讀對話與問題…請專心聆聽'
                    : revealResult
                    ? <>問題：<span lang="en">{item.questionEn}</span></>
                    : '題目逐字稿已隱藏（模擬 ALCPT 聽力），請點擊「播放聽力」後直接選出正確答案。'}
                </span>
              </div>

              {/* Options */}
              <div className="grid gap-2 sm:grid-cols-2">
                {item.options.map((opt, optIdx) => {
                  let style = 'surface-elevated hover:border-gold-500';
                  if (revealResult) {
                    if (optIdx === item.correctIndex) style = 'badge-success font-bold ring-1 ring-emerald-500/50';
                    else if (optIdx === picked) style = 'badge-danger font-bold ring-1 ring-rose-500/50';
                  } else if (picked === optIdx) {
                    style = 'border-gold-500 bg-[var(--gold-badge-bg)] font-bold ring-1 ring-gold-400';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => handlePick(item, optIdx)}
                      className={`rounded-lg px-3.5 py-2.5 text-left text-xs font-medium transition cursor-pointer sm:text-sm ${style}`}
                    >
                      <span className="mr-2 font-mono font-bold">
                        {String.fromCharCode(65 + optIdx)}.
                      </span>
                      <span lang="en">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {/* Reveal Script & Explanation */}
              {revealResult && (
                <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`text-xs font-bold ${
                        picked === item.correctIndex
                          ? 'text-[var(--success-text)]'
                          : 'text-[var(--danger-text)]'
                      }`}
                    >
                      {picked === item.correctIndex
                        ? '答對了！'
                        : `正解為 ${String.fromCharCode(65 + item.correctIndex)}。`}
                      {' · '}關鍵訊號詞：<code lang="en" className="badge-gold rounded px-1.5 py-0.5 font-mono">{item.keySignal}</code>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setOpenScripts((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-[var(--border-strong)] px-2.5 min-h-9 py-1 text-[11px] font-bold hover:border-gold-500 cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{showScript ? '隱藏逐字稿' : '展開雙語逐字稿'}</span>
                    </button>
                  </div>

                  {!immersionMode && (
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {item.explanationZh}
                    </p>
                  )}

                  {showScript && (
                    <div className="surface-elevated rounded-xl p-3.5 space-y-2 text-xs">
                      {item.scriptTurns.map((t, i) => (
                        <div key={i}>
                          <span className="font-bold text-[var(--accent-navy)]">{t.speaker}: </span>
                          <span lang="en" className="font-medium text-[var(--text-primary)]">{t.textEn}</span>
                          {!immersionMode && (
                            <p className="pl-2 text-[var(--text-secondary)]">{t.textZh}</p>
                          )}
                        </div>
                      ))}
                      <div lang="en" className="border-t border-[var(--border-subtle)] pt-2 font-bold text-[var(--accent-gold)]">
                        Q: {item.questionEn}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {labMode === 'exam' && !examSubmitted && (
        <div className="flex items-center justify-between surface-card rounded-xl p-4">
          <span className="text-xs font-semibold text-[var(--text-secondary)]">
            已作答 {answeredCount} / {items.length} 題
          </span>
          <button
            type="button"
            onClick={handleSubmitExam}
            className="rounded-xl bg-gold-400 px-5 py-2.5 text-xs font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
          >
            提交聽力仿考並查看原文
          </button>
        </div>
      )}
    </div>
  );
}
