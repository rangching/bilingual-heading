import { lazy, type ComponentType } from 'react';

const RELOAD_FLAG = 'rocna-alc-chunk-reload';

/**
 * 需要時才載入的頁面。網站重新部署後，舊分頁會找不到舊檔名，這時自動重新整理一次；
 * 仍然失敗（或目前離線）就交給 PageErrorBoundary 顯示重試按鈕。
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function lazyPage<T extends ComponentType<any>>(load: () => Promise<{ default: T }>) {
  const Page = lazy(async () => {
    try {
      const mod = await load();
      sessionStorage.removeItem(RELOAD_FLAG);
      return mod;
    } catch (err) {
      if (navigator.onLine && !sessionStorage.getItem(RELOAD_FLAG)) {
        sessionStorage.setItem(RELOAD_FLAG, '1');
        window.location.reload();
        return new Promise<never>(() => {});
      }
      throw err;
    }
  });
  return Object.assign(Page, { preload: load });
}
