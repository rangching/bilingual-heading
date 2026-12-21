import type { DialogueTurn, ListeningItem, SpeechRate } from '../types/curriculum';

let sequenceCancelFlag = false;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getPreferredUsVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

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

export function stopSpeaking(): void {
  sequenceCancelFlag = true;
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore synthesis cancellation errors
  }
}

export function speakText(
  text: string,
  rate: SpeechRate = 1.0,
  onEnd?: () => void
): void {
  if (!isSpeechSupported()) {
    onEnd?.();
    return;
  }
  stopSpeaking();
  sequenceCancelFlag = false;

  const cleanText = text.replace(/[_]{2,}/g, ' blank ');
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  const voice = getPreferredUsVoice();
  if (voice) utterance.voice = voice;

  utterance.onend = () => onEnd?.();
  utterance.onerror = () => onEnd?.();

  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    onEnd?.();
  }
}

export function speakDialogue(
  turns: DialogueTurn[],
  rate: SpeechRate,
  onTurnChange: (index: number | null) => void
): void {
  if (!isSpeechSupported() || !turns.length) {
    onTurnChange(null);
    return;
  }

  stopSpeaking();
  sequenceCancelFlag = false;

  const playAt = (index: number) => {
    if (sequenceCancelFlag || index >= turns.length) {
      onTurnChange(null);
      return;
    }
    onTurnChange(index);
    const utterance = new SpeechSynthesisUtterance(turns[index].lineEn);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    // Slight pitch differentiation between alternating speakers
    utterance.pitch = index % 2 === 0 ? 1.0 : 1.08;
    const voice = getPreferredUsVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (sequenceCancelFlag) {
        onTurnChange(null);
        return;
      }
      window.setTimeout(() => playAt(index + 1), 240);
    };
    utterance.onerror = () => onTurnChange(null);
    window.speechSynthesis.speak(utterance);
  };

  playAt(0);
}

export function speakListeningItem(
  item: ListeningItem,
  rate: SpeechRate,
  onStatusChange?: (playing: boolean) => void
): void {
  if (!isSpeechSupported()) {
    onStatusChange?.(false);
    return;
  }

  stopSpeaking();
  sequenceCancelFlag = false;
  onStatusChange?.(true);

  const segments: Array<{ text: string; pitch: number; pauseMs: number }> =
    item.scriptTurns.map((t, idx) => ({
      text: t.textEn,
      pitch: idx % 2 === 0 ? 0.98 : 1.09,
      pauseMs: 320,
    }));

  segments.push({
    text: item.questionEn,
    pitch: 1.0,
    pauseMs: 0,
  });

  const playSegment = (index: number) => {
    if (sequenceCancelFlag || index >= segments.length) {
      onStatusChange?.(false);
      return;
    }
    const seg = segments[index];
    const utterance = new SpeechSynthesisUtterance(seg.text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = seg.pitch;
    const voice = getPreferredUsVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = () => {
      if (sequenceCancelFlag) {
        onStatusChange?.(false);
        return;
      }
      if (index + 1 >= segments.length) {
        onStatusChange?.(false);
        return;
      }
      const gap = index === item.scriptTurns.length - 1 ? 520 : seg.pauseMs;
      window.setTimeout(() => playSegment(index + 1), gap);
    };
    utterance.onerror = () => onStatusChange?.(false);
    window.speechSynthesis.speak(utterance);
  };

  playSegment(0);
}
