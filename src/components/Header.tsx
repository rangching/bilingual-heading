import { useEffect, useRef } from 'react';
import {
  Anchor,
  BarChart3,
  BookOpen,
  CirclePlay,
  Download,
  Eye,
  EyeOff,
  Gauge,
  GraduationCap,
  Archive,
  Layers,
  LayoutDashboard,
  Moon,
  MoreHorizontal,
  Newspaper,
  Search,
  Sun,
  Table2,
  UserCheck,
  UserPlus,
} from 'lucide-react';
import type { CloudSyncStatus, StudentIdentity } from '../types/analytics';
import type { AppView, SpeechRate } from '../types/curriculum';
import { VIDEO_BOOKS } from '../data/bookIndex';
import { isFirebaseConfigured } from '../lib/firebaseConfig';
import { HAS_ALCPT } from '../lib/alcpt';
import { SITE_NAME, SITE_TAGLINE } from '../data/site';
import { CompassMark } from './CompassMark';

interface HeaderProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
  immersionMode: boolean;
  onToggleImmersion: () => void;
  speechRate: SpeechRate;
  onCycleSpeechRate: () => void;
  onOpenSearch: () => void;
  onOpenExport: () => void;
  onOpenCheckIn: () => void;
  onToggleTheme: () => void;
  wrongCount: number;
  studentIdentity: StudentIdentity | null;
  syncStatus: CloudSyncStatus;
}


const NAV_ITEMS: Array<{ id: AppView; label: string; icon: typeof LayoutDashboard }> = [
  { id: 'dashboard', label: '總覽儀表板', icon: LayoutDashboard },
  { id: 'curriculum', label: '課程教材', icon: BookOpen },
  ...(VIDEO_BOOKS.length ? [{ id: 'videos' as AppView, label: '影片學習', icon: CirclePlay }] : []),
  { id: 'news', label: '時事週報', icon: Newspaper },
  { id: 'tenses', label: '時態矩陣', icon: Table2 },
  { id: 'vocab', label: '軍用單字卡', icon: Layers },
  { id: 'exam', label: '模擬測驗', icon: GraduationCap },
  ...(HAS_ALCPT ? [{ id: 'alcpt' as AppView, label: 'ALCPT 歷屆', icon: Archive }] : []),
  { id: 'navy', label: '海軍口令與禮儀', icon: Anchor },
  { id: 'instructor', label: '教官後台', icon: BarChart3 },
];

export function Header({
  activeView,
  onSelectView,
  immersionMode,
  onToggleImmersion,
  speechRate,
  onCycleSpeechRate,
  onOpenSearch,
  onOpenExport,
  onOpenCheckIn,
  onToggleTheme,
  wrongCount,
  studentIdentity,
  syncStatus,
}: HeaderProps) {
  const navRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // 頁首高度隨寬度與字級改變，提供給要固定在頁首下方的內容（影片播放器）
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    // 小螢幕的 top 是負值：第一列會捲走，只算固定住的部分
    const update = () => {
      const top = Math.min(0, parseFloat(getComputedStyle(header).top) || 0);
      document.documentElement.style.setProperty('--app-header-h', `${header.offsetHeight + top}px`);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    window.addEventListener('resize', update);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  // 小螢幕導覽列可左右捲動，換頁後把目前頁面的標籤捲進畫面
  useEffect(() => {
    const nav = navRef.current;
    const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!nav || !active) return;
    nav.scrollLeft = active.offsetLeft - nav.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
  }, [activeView]);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 max-sm:-top-16 [@media(max-height:500px)]:-top-16 border-b border-gold-500/40 bg-[#0a1e3d] text-slate-100 shadow-lg">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6">
        {/* Top Row: Brand Mark + Action Utilities */}
        <div className="flex h-16 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelectView('dashboard')}
            className="flex min-w-0 items-center gap-3 text-left transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400 rounded-lg"
          >
            <CompassMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-2">
                <span className="truncate text-base font-extrabold tracking-wide text-gold-300">
                  {SITE_NAME}
                </span>
                <span className="hidden shrink-0 rounded border border-gold-400/40 bg-gold-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-gold-300 sm:inline-block">
                  個人自學
                </span>
              </div>
              <p className="hidden truncate text-xs font-medium text-slate-300 sm:block">
                {SITE_TAGLINE}
              </p>
            </div>
          </button>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Student Lightweight Check-In Pill */}
            <button
              type="button"
              onClick={onOpenCheckIn}
              className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition cursor-pointer ${
                studentIdentity
                  ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-100 hover:bg-emerald-500/25'
                  : 'border-gold-400/45 bg-gold-500/15 text-gold-200 hover:bg-gold-500/25'
              }`}
              aria-label={studentIdentity ? `學員 ${studentIdentity.displayName}，更新登記` : '學員登記'}
              title={
                studentIdentity
                  ? `已登記：${studentIdentity.classCohort} ${studentIdentity.displayName}（點擊更新）`
                  : isFirebaseConfigured
                  ? '登記班隊／學號／姓名以納入學習成效統計'
                  : '登記班隊／學號／姓名，資料只存在這台裝置'
              }
            >
              {studentIdentity ? (
                <>
                  <span
                    className={`h-2 w-2 rounded-full ${
                      syncStatus === 'syncing'
                        ? 'bg-amber-300 animate-pulse'
                        : syncStatus === 'error'
                        ? 'bg-rose-400'
                        : 'bg-emerald-400'
                    }`}
                  />
                  <UserCheck className="h-3.5 w-3.5 hidden sm:block" />
                  <span className="max-w-16 truncate sm:max-w-[130px]">
                    {studentIdentity.displayName}
                  </span>
                </>
              ) : (
                <>
                  <UserPlus className="h-3.5 w-3.5 text-gold-300" />
                  <span className="hidden sm:inline">學員登記</span>
                </>
              )}
            </button>

            {/* Search Trigger */}
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-2.5 text-xs font-medium text-slate-100 transition hover:border-gold-400/60 hover:bg-white/15 cursor-pointer"
              aria-label="全域搜尋教材與單字"
              title="全域搜尋 (⌘K / Ctrl+K)"
            >
              <Search className="h-4 w-4 text-gold-300" />
              <span className="hidden md:inline">搜尋</span>
              <kbd className="hidden rounded bg-black/30 px-1.5 py-0.5 font-mono text-[11px] text-slate-300 lg:inline">
                ⌘K
              </kbd>
            </button>

            {/* Speech Rate */}
            <button
              type="button"
              onClick={onCycleSpeechRate}
              className="hidden sm:inline-flex h-9 items-center gap-1 rounded-lg border border-white/15 bg-white/8 px-2.5 text-xs font-semibold text-slate-100 transition hover:border-gold-400/60 hover:bg-white/15 cursor-pointer"
              aria-label={`調整語音朗讀速度，目前 ${speechRate.toFixed(1)} 倍`}
              title="點擊切換美式發音語速 (0.8x / 1.0x / 1.2x)"
            >
              <Gauge className="h-3.5 w-3.5 text-gold-300" />
              <span className="font-mono">{speechRate.toFixed(1)}x</span>
            </button>

            {/* Pure English Immersion Mode Switch */}
            <button
              type="button"
              onClick={onToggleImmersion}
              aria-pressed={immersionMode}
              className={`hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition cursor-pointer ${
                immersionMode
                  ? 'border-gold-300 bg-gold-400 text-navy-950 shadow-sm'
                  : 'border-white/15 bg-white/8 text-slate-100 hover:border-gold-400/60 hover:bg-white/15'
              }`}
              title="一鍵隱藏所有中文解析，進入 Lackland AFB 純英沉浸訓練模式"
            >
              {immersionMode ? (
                <EyeOff className="h-3.5 w-3.5" />
              ) : (
                <Eye className="h-3.5 w-3.5 text-gold-300" />
              )}
              <span className="hidden sm:inline">
                {immersionMode ? '純英沉浸中' : '純英開關'}
              </span>
            </button>

            {/* Export Dialog Trigger */}
            <button
              type="button"
              onClick={onOpenExport}
              className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-2.5 text-xs font-medium text-slate-100 transition hover:border-gold-400/60 hover:bg-white/15 cursor-pointer"
              aria-label="匯出課程 JSON / CSV / Anki"
              title="資料匯出中心"
            >
              <Download className="h-4 w-4 text-gold-300" />
              <span className="hidden lg:inline">匯出</span>
            </button>

            {/* Dual-state Color Scheme Toggle (Modern Web Guidance) */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-gold-300 transition hover:border-gold-400/60 hover:bg-white/15 cursor-pointer"
              title="切換深色／淺色模式"
            >
              <span className="theme-icon-dark items-center justify-center">
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">切換至深色模式</span>
              </span>
              <span className="theme-icon-light items-center justify-center">
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span className="sr-only">切換至淺色模式</span>
              </span>
            </button>

            {/* 小螢幕：語速、純英、匯出、深淺色收進選單 */}
            <button
              type="button"
              popoverTarget="header-more"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/8 text-gold-300 sm:hidden cursor-pointer"
              aria-label="更多功能"
            >
              <MoreHorizontal className="h-4 w-4" />
            </button>
            <div id="header-more" popover="auto" className="header-more">
              <button type="button" onClick={onCycleSpeechRate} className="header-more-item">
                <Gauge className="h-4 w-4 text-gold-300" />
                <span>發音語速</span>
                <span className="ml-auto font-mono">{speechRate.toFixed(1)}x</span>
              </button>
              <button
                type="button"
                onClick={onToggleImmersion}
                aria-pressed={immersionMode}
                className="header-more-item"
              >
                {immersionMode ? (
                  <EyeOff className="h-4 w-4 text-gold-300" />
                ) : (
                  <Eye className="h-4 w-4 text-gold-300" />
                )}
                <span>純英模式</span>
                <span className="ml-auto">{immersionMode ? '開' : '關'}</span>
              </button>
              <button type="button" onClick={onToggleTheme} className="header-more-item">
                <span className="theme-icon-dark"><Moon className="h-4 w-4 text-gold-300" /></span>
                <span className="theme-icon-light"><Sun className="h-4 w-4 text-gold-300" /></span>
                <span>切換深色／淺色</span>
              </button>
              <button
                type="button"
                popoverTarget="header-more"
                popoverTargetAction="hide"
                onClick={onOpenExport}
                className="header-more-item"
              >
                <Download className="h-4 w-4 text-gold-300" />
                <span>匯出教材與進度</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs Row */}
        <nav
          ref={navRef}
          aria-label="主要功能導覽"
          className="flex items-center gap-1 overflow-x-auto pb-2 pt-0.5 scroller"
        >
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectView(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative inline-flex shrink-0 items-center gap-1.5 rounded-lg min-h-9 px-3 py-1.5 text-sm font-semibold transition cursor-pointer ${
                  isActive
                    ? 'bg-gold-400 text-navy-950 shadow-sm'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
                {id === 'exam' && wrongCount > 0 && (
                  <span
                    className={`ml-0.5 rounded-full px-1.5 py-0.5 font-mono text-[11px] font-bold leading-none ${
                      isActive ? 'bg-navy-950 text-gold-300' : 'bg-rose-500 text-white'
                    }`}
                  >
                    {wrongCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
