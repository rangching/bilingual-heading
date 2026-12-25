import type { DialogueTurn, ListeningItem, SpeechRate, VocabItem } from '../types/curriculum';
import { audioId, cleanSpeechText, speakerRoles, type VoiceRole } from './audioKey';

/** 要唸的一段文字。沒指定角色就用英文主聲音；gapMs 是唸完後的停頓。 */
export interface SpeechPart {
  text: string;
  role?: VoiceRole;
  gapMs?: number;
}

const AUDIO_BASE = `${import.meta.env.BASE_URL}audio/`;
/** 建置時有沒有 public/audio/（見 vite.config.ts）。線上版沒有音檔，就不去抓對照表。 */
export const HAS_AUDIO = __HAS_AUDIO__;
const MANIFEST_WAIT_MS = 1500;
const START_TIMEOUT_MS = 6000;

// 每次播放一個編號；編號變了，先前排定的下一段與回呼就全部作廢，不會疊音
let session = 0;
let finishCurrent: (() => void) | null = null;

// 全站共用一個播放器：iOS 只要使用者點過一次，後續接續播放就不會被擋
let player: HTMLAudioElement | null = null;

let audioIds: Set<string> | null = HAS_AUDIO ? null : new Set();
let manifestRequest: Promise<void> | null = null;

/** 載入音檔對照表。連線失敗時先用瀏覽器語音，下次播放再重試；檔案不存在就不再重試。 */
export function preloadAudioManifest(): Promise<void> {
  if (audioIds) return Promise.resolve();
  manifestRequest ??= fetch(`${AUDIO_BASE}manifest.json`)
    .then(async (res): Promise<Partial<Record<VoiceRole, string[]>>> => {
      if (res.status === 404) return {};
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then((data) => {
      audioIds = new Set(
        Object.entries(data).flatMap(([role, hashes]) => hashes.map((h) => `${role}-${h}`))
      );
    })
    .catch(() => {
      manifestRequest = null;
    });
  return manifestRequest;
}

function findAudioUrl({ text, role = 'heart' }: SpeechPart): string | null {
  // 對話單句重播時不知道原本是哪個角色，所以英文兩個聲音都找
  const roles: VoiceRole[] = role === 'zh' ? ['zh'] : [role, role === 'heart' ? 'bella' : 'heart'];
  const id = roles.map((r) => audioId(text, r)).find((x) => audioIds?.has(x));
  return id ? `${AUDIO_BASE}${id}.mp3` : null;
}

function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getPreferredVoice(zh: boolean): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (zh) return voices.find((v) => /^zh[-_]TW/i.test(v.lang)) ?? null;

  const exactPreferred = [
    'Samantha',
    'Google US English',
    'Alex',
    'Aaron',
    'Nicky',
    'Microsoft Aria Online (Natural) - English (United States)',
    'Microsoft Guy Online (Natural) - English (United States)',
  ];

  for (const name of exactPreferred) {
    const match = voices.find((v) => v.name.includes(name) && v.lang.startsWith('en'));
    if (match) return match;
  }

  return (
    voices.find((v) => v.lang === 'en-US') ??
    voices.find((v) => v.lang.startsWith('en')) ??
    null
  );
}

function speakWithBrowser(part: SpeechPart, rate: SpeechRate, done: () => void): void {
  if (!isSpeechSupported()) {
    done();
    return;
  }
  const zh = part.role === 'zh';
  const utterance = new SpeechSynthesisUtterance(cleanSpeechText(part.text));
  utterance.lang = zh ? 'zh-TW' : 'en-US';
  utterance.rate = rate;
  // 瀏覽器只有一個英文聲音，用音高區分對話的第二人
  utterance.pitch = part.role === 'bella' ? 1.08 : 1.0;
  const voice = getPreferredVoice(zh);
  if (voice) utterance.voice = voice;
  utterance.onend = done;
  utterance.onerror = done;
  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    done();
  }
}

function playPart(part: SpeechPart, rate: SpeechRate, mine: number, done: () => void): void {
  const url = findAudioUrl(part);
  if (!url) {
    speakWithBrowser(part, rate, done);
    return;
  }

  const audio = (player ??= new Audio());
  let settled = false;
  const settle = (next: () => void) => {
    if (settled || mine !== session) return;
    settled = true;
    window.clearTimeout(timer);
    next();
  };
  // 音檔載入失敗或太久沒開始播，就改用瀏覽器語音
  const fallback = () =>
    settle(() => {
      audio.onended = audio.onerror = audio.onplaying = null;
      audio.pause();
      speakWithBrowser(part, rate, done);
    });
  const timer = window.setTimeout(fallback, START_TIMEOUT_MS);

  audio.onplaying = () => window.clearTimeout(timer);
  audio.onended = () => settle(done);
  audio.onerror = fallback;
  audio.src = url;
  audio.preservesPitch = true;
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  audio.play().catch(fallback);
}

function playParts(
  parts: SpeechPart[],
  rate: SpeechRate,
  onPart?: (index: number) => void,
  onEnd?: () => void
): void {
  stopSpeaking();
  const mine = session;
  finishCurrent = onEnd ?? null;

  const playAt = (index: number) => {
    if (mine !== session) return;
    if (index >= parts.length) {
      finishCurrent = null;
      onEnd?.();
      return;
    }
    onPart?.(index);
    playPart(parts[index], rate, mine, () => {
      if (mine !== session) return;
      const isLast = index + 1 >= parts.length;
      window.setTimeout(() => playAt(index + 1), isLast ? 0 : (parts[index].gapMs ?? 300));
    });
  };

  if (audioIds) {
    playAt(0);
    return;
  }
  // 對照表通常在閒置時就載好了；還沒好就等一下，逾時改用瀏覽器語音
  const wait = new Promise<void>((resolve) => window.setTimeout(resolve, MANIFEST_WAIT_MS));
  void Promise.race([preloadAudioManifest(), wait]).then(() => playAt(0));
}

/** 停止播放，並通知正在播放的畫面還原狀態。 */
export function stopSpeaking(): void {
  session += 1;
  const finish = finishCurrent;
  finishCurrent = null;
  if (player) {
    player.onended = player.onerror = player.onplaying = null;
    player.pause();
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore synthesis cancellation errors
    }
  }
  finish?.();
}

/** 朗讀一段文字，或依序朗讀多段。有配音檔就播音檔，沒有就用瀏覽器語音。 */
export function speakText(
  text: string | SpeechPart[],
  rate: SpeechRate = 1.0,
  onEnd?: () => void
): void {
  playParts(typeof text === 'string' ? [{ text }] : text, rate, undefined, onEnd);
}

/** 單字＋例句；bilingual 時各接一段中文。 */
export function vocabParts(v: VocabItem, bilingual = false): SpeechPart[] {
  if (!bilingual) return [{ text: v.word, gapMs: 450 }, { text: v.exampleEn }];
  return [
    { text: v.word, gapMs: 350 },
    { text: v.meaningZh, role: 'zh', gapMs: 550 },
    { text: v.exampleEn, gapMs: 350 },
    { text: v.exampleZh, role: 'zh' },
  ];
}

export function speakDialogue(
  turns: DialogueTurn[],
  rate: SpeechRate,
  onTurnChange: (index: number | null) => void
): void {
  const roles = speakerRoles(turns.map((t) => t.speaker));
  playParts(
    turns.map((t, i) => ({ text: t.lineEn, role: roles[i], gapMs: 240 })),
    rate,
    onTurnChange,
    () => onTurnChange(null)
  );
}

export function speakListeningItem(
  item: ListeningItem,
  rate: SpeechRate,
  onStatusChange?: (playing: boolean) => void
): void {
  const roles = speakerRoles(item.scriptTurns.map((t) => t.speaker));
  const lastTurn = item.scriptTurns.length - 1;
  playParts(
    [
      ...item.scriptTurns.map((t, i) => ({
        text: t.textEn,
        role: roles[i],
        gapMs: i === lastTurn ? 520 : 320,
      })),
      { text: item.questionEn },
    ],
    rate,
    (index) => {
      if (index === 0) onStatusChange?.(true);
    },
    () => onStatusChange?.(false)
  );
}
