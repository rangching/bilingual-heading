/**
 * 影片觀看區段。獨立存放，不放進 AppProgressState：
 * 播放中每隔幾秒就會更新，放進去會一直觸發雲端同步。
 */
const STORAGE_KEY = 'rocna-alc-video-watch-v1';
const BUCKET_SEC = 5;
/** 兩次取樣間隔超過這個秒數就視為拖曳，不算看過中間那段。 */
const MAX_STEP_SEC = 3;

export const DONE_RATIO = 0.8;

export interface WatchRecord {
  /** 上次離開的位置（秒） */
  pos: number;
  /** 每 5 秒一格，'1' 代表看過 */
  seen: string;
}

const EMPTY: WatchRecord = { pos: 0, seen: '' };

/** 每次清除就加一；清除前開啟的播放器不能再把舊紀錄寫回來。 */
let epoch = 0;

export function watchEpoch(): number {
  return epoch;
}

export function clearAllWatch(): void {
  epoch += 1;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // 隱私模式沒有可清除的資料
  }
}

function readAll(): Record<string, WatchRecord> {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function loadWatch(videoId: string): WatchRecord {
  const rec = readAll()[videoId];
  return rec && typeof rec.pos === 'number' && typeof rec.seen === 'string' ? rec : EMPTY;
}

export function saveWatch(videoId: string, record: WatchRecord, openedEpoch: number): void {
  if (openedEpoch !== epoch) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readAll(), [videoId]: record }));
  } catch {
    // 儲存空間不足或隱私模式：這次仍可觀看，只是不會記住位置
  }
}

export function addWatched(
  record: WatchRecord,
  prevSec: number,
  nowSec: number,
  durationSec: number
): WatchRecord {
  const step = nowSec - prevSec;
  if (step <= 0 || step > MAX_STEP_SEC || durationSec <= 0) return { ...record, pos: nowSec };
  const total = Math.ceil(durationSec / BUCKET_SEC);
  const cells = record.seen.padEnd(total, '0').slice(0, total).split('');
  cells[Math.min(total - 1, Math.floor(nowSec / BUCKET_SEC))] = '1';
  return { pos: nowSec, seen: cells.join('') };
}

export function watchedRatio(record: WatchRecord): number {
  if (!record.seen) return 0;
  return (record.seen.split('1').length - 1) / record.seen.length;
}

export function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
