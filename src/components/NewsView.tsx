import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, ChevronDown, ExternalLink, Play } from 'lucide-react';
import newsData from '../data/news.json';
import { NEWS_TOPICS } from '../data/newsTopics';
import type { NewsDetail, NewsItem, NewsTopic } from '../types/curriculum';
import { DONE_RATIO, formatClock, loadWatch, watchedRatio } from '../utils/videoWatch';
import { VideoLessonPanel } from './VideoLessonPanel';

/** 由 scripts/build-news-unit.py 寫入，新的週次在前；只有已能播放的影片才會列進來。 */
const NEWS_ITEMS = newsData as NewsItem[];
const WEEKS = [...new Set(NEWS_ITEMS.map((n) => n.week))];
const TOPICS = NEWS_TOPICS.filter((t) => NEWS_ITEMS.some((n) => n.topic === t.id));

const NEWS_NOTICE = '影片旁白為 AI 語音，場景插圖由 AI 生成；內容依公開報導改寫。';
const QUIZ_NOTE = '時事題只供當次練習，不會加入錯題本，也不列入 ECL 預估分數。';

interface NewsViewProps {
  /** null 顯示列表；找不到這支影片時顯示列表與說明 */
  newsId: string | null;
  immersionMode: boolean;
  onOpenNews: (id: string | null) => void;
}

function topicOf(id: NewsTopic) {
  return NEWS_TOPICS.find((t) => t.id === id)!;
}

/** 2027-W01 → 2027 年第 1 週 */
function weekLabel(week: string): string {
  const [year, no] = week.split('-W');
  return `${year} 年第 ${Number(no)} 週`;
}

function dateLabel(iso: string): string {
  return iso.replaceAll('-', '/');
}

/** 時事影片是否看完只看這台裝置的觀看紀錄，不計入 30 冊影片課的進度。 */
function isWatched(id: string): boolean {
  return watchedRatio(loadWatch(id)) >= DONE_RATIO;
}

export function NewsView({ newsId, immersionMode, onOpenNews }: NewsViewProps) {
  const [week, setWeek] = useState('all');
  const [topic, setTopic] = useState<NewsTopic | 'all'>('all');

  const item = NEWS_ITEMS.find((n) => n.id === newsId);
  if (item) {
    return (
      <NewsLesson
        key={item.id}
        item={item}
        immersionMode={immersionMode}
        onBack={() => onOpenNews(null)}
      />
    );
  }

  const shown = NEWS_ITEMS.filter(
    (n) => (week === 'all' || n.week === week) && (topic === 'all' || n.topic === topic)
  );

  return (
    <div className="space-y-6">
      {newsId !== null && (
        <p role="status" className="badge-gold rounded-xl px-4 py-3 text-sm font-bold">
          找不到這支時事影片，可能尚未上線或已經下架。
        </p>
      )}
      <header>
        <h1 className="text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">時事週報</h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
          用一週的海事新聞練習中高級英語表達（約 ECL 60–80）。每支 3–4 分鐘，附中英逐字稿、術語、句型、3
          題測驗與新聞出處。
        </p>
      </header>

      {NEWS_ITEMS.length === 0 ? (
        <div role="status" className="surface-card rounded-xl px-5 py-12 text-center">
          <p className="text-base font-extrabold text-[var(--text-primary)]">本週影片準備中</p>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">影片上線後會列在這裡。</p>
        </div>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={week}
              onChange={(e) => setWeek(e.target.value)}
              aria-label="選擇週次"
              className="min-h-11 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 text-sm font-semibold text-[var(--text-primary)]"
            >
              <option value="all">全部週次</option>
              {WEEKS.map((w) => (
                <option key={w} value={w}>
                  {weekLabel(w)}
                </option>
              ))}
            </select>
            <div role="group" aria-label="選擇主題" className="flex flex-wrap gap-1.5">
              {[{ id: 'all' as const, labelZh: '全部主題' }, ...TOPICS].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={topic === t.id}
                  onClick={() => setTopic(t.id)}
                  className={`min-h-11 rounded-lg px-3 text-sm font-bold transition cursor-pointer ${
                    topic === t.id
                      ? 'bg-[#0a1e3d] text-gold-300'
                      : 'surface-elevated hover:border-gold-500'
                  }`}
                >
                  {t.labelZh}
                </button>
              ))}
            </div>
          </div>

          {shown.length === 0 && (
            <p role="status" className="surface-card rounded-xl px-5 py-10 text-center text-sm text-[var(--text-secondary)]">
              這一週沒有這個主題的影片，換個週次或主題看看。
            </p>
          )}

          {WEEKS.map((w) => {
            const items = shown.filter((n) => n.week === w);
            if (!items.length) return null;
            return (
              <section key={w} aria-labelledby={`news-${w}`}>
                <h2 id={`news-${w}`} className="mb-3 text-base font-extrabold text-[var(--text-primary)]">
                  {weekLabel(w)}
                </h2>
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {items.map((n) => (
                    <li key={n.id}>
                      <NewsCard item={n} immersionMode={immersionMode} onOpen={() => onOpenNews(n.id)} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </>
      )}
    </div>
  );
}

interface NewsCardProps {
  item: NewsItem;
  immersionMode: boolean;
  onOpen: () => void;
}

/** 片頭標題畫面。YouTube 自動截的縮圖每支都是同一張底圖，分不出主題。 */
const posterOf = (id: string) => `${import.meta.env.BASE_URL}news/${id}.jpg`;

function NewsCard({ item, immersionMode, onOpen }: NewsCardProps) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="surface-card group flex h-full w-full flex-col overflow-hidden rounded-xl text-left transition hover:border-[var(--border-strong)] cursor-pointer"
    >
      <span className="relative block aspect-video w-full overflow-hidden bg-[#061327]">
        <img
          src={posterOf(item.id)}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover opacity-80 transition group-hover:opacity-100"
        />
        <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/75 px-1.5 py-0.5 font-mono text-xs font-bold text-white">
          <Play className="h-3 w-3 fill-current" />
          {formatClock(item.durationSec)}
        </span>
      </span>
      <span className="flex flex-1 flex-col p-4">
        <span className="flex items-center justify-between gap-2 text-xs font-bold">
          <span className="text-[var(--accent-gold)]">{topicOf(item.topic).labelZh}</span>
          {isWatched(item.id) && (
            <span className="inline-flex shrink-0 items-center gap-1 text-[var(--success-text)]">
              <CheckCircle2 className="h-4 w-4" />
              已看完
            </span>
          )}
        </span>
        <span lang="en" className="mt-1.5 text-sm font-bold text-[var(--text-primary)]">
          {item.titleEn}
        </span>
        {!immersionMode && (
          <span className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{item.titleZh}</span>
        )}
        <span className="mt-2 text-xs text-[var(--text-muted)]">資料截至 {dateLabel(item.periodEnd)}</span>
      </span>
    </button>
  );
}

interface NewsLessonProps {
  item: NewsItem;
  immersionMode: boolean;
  onBack: () => void;
}

/** 換影片時請用 key={item.id} 重新掛載。 */
function NewsLesson({ item, immersionMode, onBack }: NewsLessonProps) {
  const path = `news/${item.id}.json`;
  const [detail, setDetail] = useState<NewsDetail | null>(null);
  const [failed, setFailed] = useState(false);
  const [completed, setCompleted] = useState(() => isWatched(item.id));

  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}${path}`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json() as Promise<NewsDetail>;
      })
      .then((data) => alive && setDetail(data))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [path]);

  const topic = topicOf(item.topic);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-1.5 text-sm font-bold text-[var(--accent-navy)] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          所有時事影片
        </button>
        <header>
          <p className="text-xs font-bold text-[var(--accent-gold)]">
            {weekLabel(item.week)}｜{topic.labelZh}
          </p>
          <h1 lang="en" className="mt-1 text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
            {item.titleEn}
          </h1>
          {!immersionMode && (
            <>
              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">{item.titleZh}</p>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                {item.summaryZh}
              </p>
            </>
          )}
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            資料截至 {dateLabel(item.periodEnd)}｜訓練重點：{topic.trainingZh}
          </p>
        </header>
      </div>

      <VideoLessonPanel
        unit={{
          id: item.id,
          youtubeId: item.youtubeId,
          durationSec: item.durationSec,
          quizzes: detail?.quizzes ?? [],
        }}
        transcriptPath={path}
        completed={completed}
        immersionMode={immersionMode}
        onComplete={() => setCompleted(true)}
        onSubmitQuiz={() => {}}
        posterUrl={posterOf(item.id)}
        noticeZh={NEWS_NOTICE}
        quizNoteZh={QUIZ_NOTE}
      >
        {failed && (
          <p role="alert" className="text-sm text-[var(--text-secondary)]">
            術語、測驗與出處載入失敗，請重新整理頁面。
          </p>
        )}
        {detail && <NewsLanguage detail={detail} immersionMode={immersionMode} />}
      </VideoLessonPanel>

      <NewsAbout item={item} detail={detail} />
    </div>
  );
}

function NewsLanguage({ detail, immersionMode }: { detail: NewsDetail; immersionMode: boolean }) {
  return (
    <>
      <section aria-labelledby="news-terms-title">
        <h2 id="news-terms-title" className="mb-3 text-lg font-extrabold text-[var(--text-primary)]">
          術語
        </h2>
        <dl className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {detail.terms.map((t) => (
            <div key={t.en} className="surface-card rounded-lg px-4 py-3">
              <dt lang="en" className="text-sm font-bold text-[var(--text-primary)]">{t.en}</dt>
              {!immersionMode && <dd className="mt-0.5 text-sm text-[var(--text-secondary)]">{t.zh}</dd>}
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="news-patterns-title">
        <h2 id="news-patterns-title" className="mb-3 text-lg font-extrabold text-[var(--text-primary)]">
          句型
        </h2>
        <ul className="surface-card divide-y divide-[var(--border-subtle)] rounded-xl px-4 sm:px-5">
          {detail.patterns.map((p) => (
            <li key={p.en} className="grid gap-1 py-4 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-5">
              <div>
                <p lang="en" className="text-base font-bold text-[var(--accent-navy)]">{p.en}</p>
                {!immersionMode && <p className="text-sm text-[var(--text-secondary)]">{p.zh}</p>}
              </div>
              <div>
                <p lang="en" className="text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                  {p.exampleEn}
                </p>
                {!immersionMode && (
                  <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-secondary)]">{p.exampleZh}</p>
                )}
              </div>
            </li>
          ))}
        </ul>

        {detail.briefs.length > 0 && (
          <>
            <h3 className="mt-5 mb-3 text-base font-extrabold text-[var(--text-primary)]">換你簡報</h3>
            <ul className="grid gap-3 md:grid-cols-2">
              {detail.briefs.map((b) => (
                <li key={b.pattern} className="surface-card rounded-xl p-4">
                  <p lang="en" className="text-sm font-bold leading-relaxed text-[var(--text-primary)]">
                    {b.pattern}
                  </p>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">提示：{b.hint}</p>
                  <details className="group mt-1">
                    <summary className="flex min-h-11 items-center gap-1 text-sm font-bold text-[var(--accent-navy)] cursor-pointer">
                      看示範句
                      <ChevronDown aria-hidden="true" className="h-4 w-4 transition group-open:rotate-180" />
                    </summary>
                    <p lang="en" className="text-sm font-semibold leading-relaxed text-[var(--text-primary)]">
                      {b.answerEn}
                    </p>
                    {!immersionMode && (
                      <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-secondary)]">{b.answerZh}</p>
                    )}
                  </details>
                </li>
              ))}
            </ul>
          </>
        )}
      </section>
    </>
  );
}

function NewsAbout({ item, detail }: { item: NewsItem; detail: NewsDetail | null }) {
  return (
    <section aria-labelledby="news-sources-title" className="border-t border-[var(--border-subtle)] pt-6">
      <h2 id="news-sources-title" className="text-lg font-extrabold text-[var(--text-primary)]">
        出處與資料日期
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
        資料期間：{dateLabel(item.periodStart)} 至 {dateLabel(item.periodEnd)}
        {detail?.dataNoteZh && `（${detail.dataNoteZh}）`}。截止日之後的發展不在本片範圍內。
      </p>
      {detail && (
        <ol className="mt-3 divide-y divide-[var(--border-subtle)]">
          {detail.sources.map((s) => (
            <li key={s.url} className="py-3 text-sm">
              <p className="text-xs text-[var(--text-secondary)]">
                <span className="font-bold">{s.name}</span>｜{dateLabel(s.date)}
                {s.background && '｜背景資料'}
              </p>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex min-h-6 items-start gap-1.5 font-semibold leading-relaxed text-[var(--accent-navy)] hover:underline"
              >
                <span lang="en">{s.title}</span>
                <ExternalLink aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0" />
              </a>
            </li>
          ))}
        </ol>
      )}
      <ul className="mt-3 list-disc space-y-1 pl-5 text-xs leading-relaxed text-[var(--text-secondary)]">
        <li>影片旁白為 AI 語音，場景插圖由 AI 生成，不是真實照片。</li>
        <li>本單元為個人自學教材，非官方，不代表任何機關或學校的立場。</li>
        <li>地圖以 Natural Earth 公有領域資料繪製，邊界僅供示意，不代表任何政治立場。</li>
      </ul>
    </section>
  );
}
