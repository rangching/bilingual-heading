/** 配音角色：heart 主聲音、bella 對話第二人（英文），zh 為中文。 */
export type VoiceRole = 'heart' | 'bella' | 'zh';

/** 填空題的底線唸成 blank。音檔編號與瀏覽器語音都用這個結果，兩邊才會一致。 */
export function cleanSpeechText(text: string): string {
  return text.replace(/_{2,}/g, ' blank ').replace(/\s+/g, ' ').trim();
}

/** 音檔編號＝角色＋文字雜湊（cyrb53）。教材文字一改，編號就變，不會播到舊音檔。 */
export function audioId(text: string, role: VoiceRole): string {
  const s = cleanSpeechText(text);
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 2654435761);
    h2 = Math.imul(h2 ^ c, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  const hash = 4294967296 * (2097151 & h2) + (h1 >>> 0);
  return `${role}-${hash.toString(36).padStart(11, '0')}`;
}

/**
 * 對話中每一句的角色：同一人固定同一個聲音，第一位說話者用主聲音。
 * 只有兩個聲音，三人以上時選「相鄰兩句不同人卻同聲」次數最少的分法。
 */
export function speakerRoles(speakers: string[]): VoiceRole[] {
  const order = [...new Set(speakers)];
  const idx = speakers.map((s) => order.indexOf(s));
  const isBella = (mask: number, who: number) => who > 0 && Boolean(mask & (1 << (who - 1)));
  let best = 0;
  let bestClashes = Infinity;
  for (let mask = 0; mask < 1 << Math.max(0, order.length - 1); mask++) {
    let clashes = 0;
    for (let i = 1; i < idx.length; i++) {
      if (idx[i] !== idx[i - 1] && isBella(mask, idx[i]) === isBella(mask, idx[i - 1])) clashes++;
    }
    if (clashes < bestClashes) [best, bestClashes] = [mask, clashes];
  }
  return idx.map((who) => (isBella(best, who) ? 'bella' : 'heart'));
}
