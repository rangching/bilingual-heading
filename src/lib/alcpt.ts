/** ALCPT 歷屆題本僅限本機開發模式；正式建置一律為 false，不顯示入口也不接受網址。 */
export const HAS_ALCPT: boolean =
  import.meta.env.DEV && Object.keys(import.meta.glob('../private/alcpt/index.json')).length > 0;

export const ALCPT_HISTORY_KEY = 'rocna-alc-alcpt-history-v1';

export function clearAlcptHistory(): void {
  try {
    localStorage.removeItem(ALCPT_HISTORY_KEY);
  } catch {
    // 隱私模式沒有可清除的資料
  }
}
