import type { DialogueTurn, SpeechRate } from '../types/curriculum';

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
