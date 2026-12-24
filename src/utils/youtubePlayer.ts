/** YouTube IFrame Player API 的最小包裝：按下播放才載入，連不上時回報錯誤。 */
export interface YouTubePlayer {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  getCurrentTime(): number;
  getDuration(): number;
  getPlayerState(): number;
  destroy(): void;
}

interface YouTubeApi {
  Player: new (
    el: HTMLElement,
    options: {
      host: string;
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, string | number>;
      events: {
        onReady: () => void;
        onError: (e: { data: number }) => void;
      };
    }
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export type PlayerFailure = 'blocked' | 'unavailable';

export const YT_PLAYING = 1;
const LOAD_TIMEOUT_MS = 12_000;

let apiPromise: Promise<YouTubeApi> | null = null;

function loadApi(): Promise<YouTubeApi> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  apiPromise ??= new Promise<YouTubeApi>((resolve, reject) => {
    const script = document.createElement('script');
    const timer = window.setTimeout(() => fail(), LOAD_TIMEOUT_MS);
    const fail = () => {
      window.clearTimeout(timer);
      script.remove();
      apiPromise = null; // 下次按播放可以重試
      reject(new Error('blocked'));
    };
    window.onYouTubeIframeAPIReady = () => {
      window.clearTimeout(timer);
      resolve(window.YT!);
    };
    script.src = 'https://www.youtube.com/iframe_api';
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return apiPromise;
}

/**
 * 在 host 裡建立播放器。回傳取消函式；元件卸載或重試前一定要呼叫。
 * 學校或營區網路擋住 YouTube 時，會在逾時後以 'blocked' 回報。
 */
export function mountYouTubePlayer(
  host: HTMLElement,
  videoId: string,
  startSec: number,
  onReady: (player: YouTubePlayer) => void,
  onFail: (reason: PlayerFailure) => void
): () => void {
  let player: YouTubePlayer | null = null;
  let settled = false;
  const settle = (action: () => void) => {
    if (settled) return;
    settled = true;
    window.clearTimeout(timer);
    action();
  };
  const timer = window.setTimeout(() => settle(() => onFail('blocked')), LOAD_TIMEOUT_MS);

  loadApi()
    .then((api) => {
      if (settled) return;
      // API 會用 iframe 取代這個節點，所以不能直接交出 React 管理的元素
      const slot = document.createElement('div');
      host.replaceChildren(slot);
      player = new api.Player(slot, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          autoplay: 1,
          playsinline: 1,
          rel: 0,
          start: Math.floor(startSec),
          origin: window.location.origin,
        },
        events: {
          onReady: () => settle(() => onReady(player!)),
          onError: () => {
            settled = true;
            window.clearTimeout(timer);
            onFail('unavailable');
          },
        },
      });
    })
    .catch(() => settle(() => onFail('blocked')));

  return () => {
    settled = true;
    window.clearTimeout(timer);
    try {
      player?.destroy();
    } catch {
      // 播放器尚未就緒時 destroy 可能丟例外，節點會在下一行清掉
    }
    host.replaceChildren();
  };
}
