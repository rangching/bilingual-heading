import { ArrowLeft, BookOpen, CheckCircle2, Play } from 'lucide-react';
import { BOOK_SUMMARIES, VIDEO_BOOKS } from '../data/bookIndex';
import { TRACK_META } from '../data/trackMeta';
import { VIDEO_UNITS, bookTranscriptPath, getPublishedVideo } from '../data/videos';
import type { AppProgressState } from '../types/curriculum';
import { formatClock } from '../utils/videoWatch';
import { VideoLessonPanel } from './VideoLessonPanel';

interface VideoLibraryViewProps {
  /** null 顯示影片列表，否則顯示該冊影片；該冊還沒上線時顯示列表與說明 */
  bookId: number | null;
  progress: AppProgressState;
  immersionMode: boolean;
  onOpenVideo: (bookId: number | null) => void;
  onOpenBook: (bookId: number) => void;
  onCompleteVideo: (videoId: string) => void;
  onSubmitQuiz: (wrongIds: string[], correctIds: string[]) => void;
}

/** 還沒上線的冊別，連號合併成「22–30」。 */
const PENDING_BOOKS = BOOK_SUMMARIES.filter((b) => !b.videoId)
  .reduce<number[][]>((runs, { id }) => {
    const last = runs.at(-1);
    if (last && last[1] === id - 1) last[1] = id;
    else runs.push([id, id]);
    return runs;
  }, [])
  .map(([from, to]) => (from === to ? `${from}` : `${from}–${to}`))
  .join('、');

const TRACKS = Object.values(TRACK_META).sort((a, b) => a.order - b.order);

export function VideoLibraryView({
  bookId,
  progress,
  immersionMode,
  onOpenVideo,
  onOpenBook,
  onCompleteVideo,
  onSubmitQuiz,
}: VideoLibraryViewProps) {
  const unit = bookId === null ? undefined : getPublishedVideo(bookId);

  if (unit) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onOpenVideo(null)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[var(--accent-navy)] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            所有影片
          </button>
          <button
            type="button"
            onClick={() => onOpenBook(unit.bookId)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[var(--accent-navy)] hover:underline cursor-pointer"
          >
            <BookOpen className="h-4 w-4" />
            前往 Book {unit.bookId} 教材
          </button>
        </div>
        <header>
          <p className="font-mono text-xs font-bold text-[var(--accent-gold)]">Book {unit.bookId}</p>
          <h1 lang="en" className="mt-1 text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
            {unit.titleEn}
          </h1>
          {!immersionMode && (
            <>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">{unit.titleZh}</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {unit.summaryZh}
              </p>
            </>
          )}
        </header>
        <VideoLessonPanel
          key={unit.id}
          unit={unit}
          transcriptPath={bookTranscriptPath(unit.bookId)}
          completed={progress.completedVideos.includes(unit.id)}
          immersionMode={immersionMode}
          onComplete={onCompleteVideo}
          onSubmitQuiz={onSubmitQuiz}
        />
      </div>
    );
  }

  const doneCount = VIDEO_BOOKS.filter((b) => progress.completedVideos.includes(b.videoId)).length;

  return (
    <div className="space-y-8">
      {bookId !== null && (
        <div role="status" className="badge-gold flex flex-wrap items-center justify-between gap-3 rounded-xl px-4 py-3">
          <p className="text-sm font-bold">Book {bookId} 影片尚未上線，可先學習該冊教材，或看下方已上線的影片。</p>
          <button
            type="button"
            onClick={() => onOpenBook(bookId)}
            className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold underline underline-offset-2 cursor-pointer"
          >
            <BookOpen className="h-4 w-4" />
            前往 Book {bookId} 教材
          </button>
        </div>
      )}
      <header>
        <h1 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">影片學習</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
          每冊一支短片：先聽情境對話，再看句型圖解，最後跟讀。已上線 {VIDEO_BOOKS.length} 支，規劃{' '}
          {BOOK_SUMMARIES.length} 支；你已看完 {doneCount} 支。
          {PENDING_BOOKS && ` Book ${PENDING_BOOKS} 影片尚未上線。`}
        </p>
      </header>

      {TRACKS.map((track) => {
        const units = VIDEO_UNITS.filter(
          (v) => v.youtubeId && BOOK_SUMMARIES.find((b) => b.id === v.bookId)?.track === track.id
        );
        if (!units.length) return null;
        return (
          <section key={track.id} aria-labelledby={`video-track-${track.id}`}>
            <h2
              id={`video-track-${track.id}`}
              className="mb-3 text-base font-extrabold text-[var(--text-primary)]"
            >
              {track.labelZh}
              <span className="ml-2 text-xs font-semibold text-[var(--text-muted)]">{track.bookRange}</span>
            </h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {units.map((v) => {
                const done = progress.completedVideos.includes(v.id);
                return (
                  <li key={v.id}>
                    <button
                      type="button"
                      onClick={() => onOpenVideo(v.bookId)}
                      className="surface-card group flex h-full w-full flex-col overflow-hidden rounded-xl text-left transition hover:border-[var(--border-strong)] cursor-pointer"
                    >
                      <span className="relative block aspect-video w-full overflow-hidden bg-[#061327]">
                        <img
                          src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
                        />
                        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 font-mono text-xs font-bold text-white">
                          <Play className="h-3 w-3 fill-current" />
                          {formatClock(v.durationSec)}
                        </span>
                      </span>
                      <span className="flex flex-1 flex-col p-4">
                        <span className="flex items-center justify-between gap-2 text-xs font-bold">
                          <span className="font-mono text-[var(--accent-gold)]">Book {v.bookId}</span>
                          {done && (
                            <span className="inline-flex items-center gap-1 text-[var(--success-text)]">
                              <CheckCircle2 className="h-4 w-4" />
                              已看完
                            </span>
                          )}
                        </span>
                        <span lang="en" className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">{v.titleEn}</span>
                        {!immersionMode && (
                          <span className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                            {v.titleZh}
                          </span>
                        )}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
