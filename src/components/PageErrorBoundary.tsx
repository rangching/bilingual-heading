import { Component, type ReactNode } from 'react';

/** 頁面程式載入失敗（網路中斷、網站剛更新）時，提供重新載入，不讓整個網站變成空白。 */
export class PageErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="surface-card mx-auto max-w-md space-y-3 rounded-2xl p-8 text-center">
        <h1 className="text-lg font-extrabold">這一頁沒有載入成功</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          可能是網路中斷，或網站剛更新。你的學習進度已保存在這台裝置。
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="rounded-xl bg-gold-400 px-5 py-2.5 text-sm font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
        >
          重新載入
        </button>
      </div>
    );
  }
}
