import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { CheckCircle2, ExternalLink, Play } from 'lucide-react';
import type { VideoQuizQuestion, VideoTranscript, VideoUnit } from '../types/curriculum';
import { stopSpeaking } from '../utils/speech';
import {
  DONE_RATIO,
  addWatched,
  formatClock,
  loadWatch,
  saveWatch,
  watchEpoch,
  watchedRatio,
} from '../utils/videoWatch';
import {
  YT_PLAYING,
  mountYouTubePlayer,
  type PlayerFailure,
  type YouTubePlayer,
} from '../utils/youtubePlayer';
import { VideoQuiz } from './VideoQuiz';

interface VideoLessonPanelProps {
  /** 小測驗可以晚一點才載入，還沒有題目時先不顯示 */
  unit: Pick<VideoUnit, 'id' | 'youtubeId' | 'durationSec'> & { quizzes: VideoQuizQuestion[] };
  /** 小節與逐字稿的檔案，相對於網站根目錄，例如 video/b01.json */
  transcriptPath: string;
  completed: boolean;
  immersionMode: boolean;
  onComplete: (videoId: string) => void;
  onSubmitQuiz: (wrongIds: string[], correctIds: string[]) => void;
  /** 播放前的封面圖，不給就用 YouTube 的縮圖 */
  posterUrl?: string;
  /** 播放器下方的 AI 生成說明 */
  noticeZh?: string;
  quizNoteZh?: string;
  /** 放在逐字稿與小測驗之間的內容 */
  children?: ReactNode;
}

const BOOK_NOTICE =
  '影片旁白為 AI 語音，人物與場景插圖由 AI 生成；對話情節為教學虛構，不代表任何單位的規定或立場。';

const POLL_MS = 500;
const SAVE_EVERY_MS = 5000;
/** 使用者自己捲動逐字稿後，暫停自動跟隨的時間。 */
const FOLLOW_PAUSE_MS = 5000;

const FAILURE_TEXT: Record<PlayerFailure, string> = {
  blocked: '連不上 YouTube。學校或營區網路可能擋住影片，換個網路再試，或先用下方逐字稿與小測驗學習。',
  unavailable: '這支影片目前無法播放，可能已下架或尚未公開。逐字稿與小測驗仍可使用。',
};

function lastIndexAt(items: Array<{ t: number }>, sec: number): number {
  let found = -1;
  for (let i = 0; i < items.length && items[i].t <= sec + 0.05; i += 1) found = i;
  return found;
}

/** 換影片時請用 key={unit.id} 重新掛載。 */
export function VideoLessonPanel({
  unit,
  transcriptPath,
  completed,
  immersionMode,
  onComplete,
  onSubmitQuiz,
  posterUrl,
  noticeZh = BOOK_NOTICE,
  quizNoteZh,
  children,
}: VideoLessonPanelProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'ready' | PlayerFailure>('idle');
  const [transcript, setTranscript] = useState<VideoTranscript | null>(null);
  const [transcriptFailed, setTranscriptFailed] = useState(false);
  const [activeLine, setActiveLine] = useState(-1);
  const [activeSegment, setActiveSegment] = useState(-1);
  const [ratio, setRatio] = useState(() => watchedRatio(loadWatch(unit.id)));

  const hostRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const unmountPlayerRef = useRef<(() => void) | null>(null);
  const watchRef = useRef(loadWatch(unit.id));
  const epochRef = useRef(watchEpoch());
  const followAfterRef = useRef(0);
  const completedRef = useRef(completed);
  completedRef.current = completed;
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const resumeAt =
    watchRef.current.pos > 10 && watchRef.current.pos < unit.durationSec - 10
      ? watchRef.current.pos
      : 0;

  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}${transcriptPath}`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<VideoTranscript>;
      })
      .then((data) => alive && setTranscript(data))
      .catch(() => alive && setTranscriptFailed(true));
    return () => {
      alive = false;
    };
  }, [transcriptPath]);

  useEffect(
    () => () => {
      unmountPlayerRef.current?.();
      unmountPlayerRef.current = null;
    },
    []
  );

  const start = useCallback(
    (sec: number) => {
      if (!hostRef.current) return;
      stopSpeaking();
      unmountPlayerRef.current?.();
      playerRef.current = null;
      setStatus('loading');
      unmountPlayerRef.current = mountYouTubePlayer(
        hostRef.current,
        unit.youtubeId,
        sec,
        (player) => {
          playerRef.current = player;
          setStatus('ready');
        },
        (reason) => {
          playerRef.current = null;
          unmountPlayerRef.current?.();
          unmountPlayerRef.current = null;
          setStatus(reason);
        }
      );
    },
    [unit.youtubeId]
  );

  const jumpTo = (sec: number) => {
    followAfterRef.current = 0;
    const player = playerRef.current;
    if (!player) {
      start(sec);
      return;
    }
    stopSpeaking();
    player.seekTo(sec, true);
    player.playVideo();
  };

  // 取樣播放位置：標示目前句子、累計看過的區段
  useEffect(() => {
    if (status !== 'ready') return;
    let prevSec = playerRef.current?.getCurrentTime() ?? 0;
    let savedAt = Date.now();
    let wasPlaying = false;

    const tick = () => {
      const player = playerRef.current;
      if (!player) return;
      const now = player.getCurrentTime();
      const playing = player.getPlayerState() === YT_PLAYING;
      if (playing && !wasPlaying) stopSpeaking();

      if (transcript) {
        setActiveLine(lastIndexAt(transcript.lines, now));
        setActiveSegment(lastIndexAt(transcript.segments, now));
      }
      if (playing) {
        watchRef.current = addWatched(watchRef.current, prevSec, now, player.getDuration());
        const next = watchedRatio(watchRef.current);
        setRatio(next);
        if (next >= DONE_RATIO && !completedRef.current) onCompleteRef.current(unit.id);
      }
      if ((wasPlaying && !playing) || (playing && Date.now() - savedAt >= SAVE_EVERY_MS)) {
        saveWatch(unit.id, watchRef.current, epochRef.current);
        savedAt = Date.now();
      }
      prevSec = now;
      wasPlaying = playing;
    };

    const timer = window.setInterval(tick, POLL_MS);
    const flush = () => saveWatch(unit.id, watchRef.current, epochRef.current);
    window.addEventListener('pagehide', flush);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('pagehide', flush);
      flush();
    };
  }, [status, transcript, unit.id]);

  // 逐字稿跟著播放捲動；只捲清單本身，不動整頁
  useEffect(() => {
    const list = listRef.current;
    if (!list || activeLine < 0 || Date.now() < followAfterRef.current) return;
    const row = list.children[activeLine] as HTMLElement | undefined;
    if (!row) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({
      top: row.offsetTop - list.clientHeight / 3,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [activeLine]);

  const pauseFollow = () => {
    followAfterRef.current = Date.now() + FOLLOW_PAUSE_MS;
  };

  const failure = status === 'blocked' || status === 'unavailable' ? status : null;
  const pct = Math.min(100, Math.round(ratio * 100));

  return (
    <div className="space-y-6">
      {/* 手機與平板直向時播放器固定在頁首下方。左欄用 contents 攤平，播放器才能一路固定到逐字稿結束；
          格線項目只能在自己那一列內固定，所以單欄時用 flex 而不是 grid。 */}
      <div className="flex flex-col gap-5 xl:grid xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0 max-lg:contents lg:space-y-4">
          <div className="video-frame relative aspect-video overflow-hidden rounded-xl bg-[#061327] max-lg:portrait:sticky max-lg:portrait:top-[var(--app-header-h,7rem)] max-lg:portrait:z-10 max-lg:portrait:shadow-lg">
            <div ref={hostRef} className="absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full" />
            {status === 'idle' && (
              <button
                type="button"
                onClick={() => start(resumeAt)}
                className="group absolute inset-0 cursor-pointer text-left"
              >
                <img
                  src={posterUrl ?? `https://i.ytimg.com/vi/${unit.youtubeId}/hqdefault.jpg`}
                  alt=""
                  className="h-full w-full object-cover opacity-60 transition group-hover:opacity-75"
                />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-gold-400 px-6 text-base font-extrabold text-navy-950">
                    <Play className="h-5 w-5 fill-current" />
                    {resumeAt ? `從 ${formatClock(resumeAt)} 繼續` : '播放影片'}
                  </span>
                </span>
              </button>
            )}
            {status === 'loading' && (
              <p
                role="status"
                className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-200"
              >
                影片載入中…
              </p>
            )}
            {failure && (
              <div
                role="alert"
                className="absolute inset-0 flex flex-col items-center justify-center gap-3 overflow-y-auto p-4 text-center text-white"
              >
                <p className="max-w-md text-sm leading-relaxed">{FAILURE_TEXT[failure]}</p>
                <div className="flex flex-wrap justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => start(resumeAt)}
                    className="min-h-11 rounded-lg bg-gold-400 px-4 text-sm font-bold text-navy-950 cursor-pointer"
                  >
                    重新載入
                  </button>
                  <a
                    href={`https://www.youtube.com/watch?v=${unit.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-white/40 px-4 text-sm font-bold"
                  >
                    在 YouTube 開啟
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 text-xs font-semibold text-[var(--text-secondary)]">
            {completed ? (
              <span className="inline-flex items-center gap-1.5 text-[var(--success-text)]">
                <CheckCircle2 className="h-4 w-4" />
                已看完
              </span>
            ) : (
              <span className="shrink-0">已看 {pct}%（{DONE_RATIO * 100}% 算看完）</span>
            )}
            <div
              role="progressbar"
              aria-label="觀看進度"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1.5 flex-1 overflow-hidden rounded-full bg-[var(--bg-elevated)]"
            >
              <div className="h-full bg-[var(--accent-gold)]" style={{ width: `${pct}%` }} />
            </div>
          </div>

          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            {noticeZh}
          </p>

          {transcript && (
            <nav aria-label="影片小節">
              <ol className="grid gap-1 sm:grid-cols-2">
                {transcript.segments.map((seg, i) => (
                  <li key={seg.t}>
                    <button
                      type="button"
                      onClick={() => jumpTo(seg.t)}
                      aria-current={i === activeSegment ? 'true' : undefined}
                      className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition cursor-pointer ${
                        i === activeSegment
                          ? 'bg-[var(--gold-badge-bg)] font-bold text-[var(--gold-badge-text)]'
                          : 'text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`}
                    >
                      <span className="w-10 shrink-0 font-mono text-xs">{formatClock(seg.t)}</span>
                      <span>{seg.title}</span>
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>

        <section aria-labelledby="video-transcript-title" className="min-w-0">
          <h2
            id="video-transcript-title"
            className="mb-2 text-sm font-extrabold text-[var(--text-primary)]"
          >
            {immersionMode ? '英文逐字稿' : '中英逐字稿'}
          </h2>
          {transcriptFailed && (
            <p className="text-sm text-[var(--text-secondary)]">逐字稿載入失敗，請重新整理頁面。</p>
          )}
          {transcript && (
            <ol
              ref={listRef}
              onWheel={pauseFollow}
              onTouchMove={pauseFollow}
              className="surface-card relative max-h-[420px] overflow-y-auto rounded-xl p-2 scroller xl:max-h-[560px]"
            >
              {transcript.lines.map((line, i) => (
                <li key={line.t}>
                  <button
                    type="button"
                    onClick={() => jumpTo(line.t)}
                    aria-current={i === activeLine ? 'true' : undefined}
                    className={`flex min-h-11 w-full gap-3 rounded-lg px-2.5 py-2 text-left transition cursor-pointer ${
                      i === activeLine
                        ? 'bg-[var(--gold-badge-bg)]'
                        : 'hover:bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <span className="w-9 shrink-0 pt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                      {formatClock(line.t)}
                    </span>
                    <span className="min-w-0">
                      {line.en && (
                        <span lang="en" className="block text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                          {line.en}
                        </span>
                      )}
                      {line.zh && !immersionMode && (
                        <span className="block text-xs leading-relaxed text-[var(--text-secondary)]">
                          {line.zh}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      {children}

      {unit.quizzes.length > 0 && (
        <VideoQuiz
          quizzes={unit.quizzes}
          noteZh={quizNoteZh}
          immersionMode={immersionMode}
          onSubmit={onSubmitQuiz}
        />
      )}
    </div>
  );
}
