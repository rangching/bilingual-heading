import { useEffect, useRef, useState } from 'react';
import { Check, Download, FileJson, FileSpreadsheet, Layers, RotateCcw, X } from 'lucide-react';
import { ALL_ADVANCED_BOOKS, ALL_BOOKS, ALL_VOCAB, CURRICULUM_STATS } from '../data/books';
import type { AppProgressState } from '../types/curriculum';
import {
  exportAnkiTsv,
  exportFullCurriculumJson,
  exportProgressJson,
  exportVocabCsv,
} from '../utils/exportData';

interface ExportDialogProps {
  isOpen: boolean;
  onClose: () => void;
  progress: AppProgressState;
  onResetProgress: () => void;
}

export function ExportDialog({
  isOpen,
  onClose,
  progress,
  onResetProgress,
}: ExportDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedBook, setSelectedBook] = useState<'all' | number>('all');
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      setNotice(null);
      setConfirmReset(false);
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ('closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const targetVocab =
    selectedBook === 'all'
      ? ALL_VOCAB
      : ALL_VOCAB.filter((v) => v.bookId === selectedBook);
  const exportLabel = selectedBook === 'all' ? 'books-1-30' : `book-${String(selectedBook).padStart(2, '0')}`;

  const flashNotice = (msg: string) => {
    setNotice(msg);
    window.setTimeout(() => setNotice(null), 3000);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="export-dialog-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className="app-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#0a1e3d] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <Download className="h-5 w-5 text-gold-300" />
          <h1 id="export-dialog-title" className="text-base font-bold">
            資料匯出中心（JSON / CSV / Anki）
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="關閉匯出視窗"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="space-y-5 overflow-y-auto p-5 scroller">
        <div className="surface-elevated flex flex-wrap items-center justify-between gap-3 rounded-xl p-3.5 text-xs">
          <span className="font-semibold text-[var(--text-secondary)]">
            選擇單字匯出範圍（CSV / Anki 適用）：
          </span>
          <select
            value={selectedBook}
            onChange={(e) =>
              setSelectedBook(e.target.value === 'all' ? 'all' : Number(e.target.value))
            }
            aria-label="選擇匯出冊別"
            className="rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-semibold text-[var(--text-primary)]"
          >
            <option value="all">全部 Books 1–30（{ALL_VOCAB.length} 詞）</option>
            <optgroup label="初級班（Books 1–12）">
              {ALL_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id}（{b.vocabulary.length} 詞）
                </option>
              ))}
            </optgroup>
            <optgroup label="儲備班／精進班（Books 13–30）">
              {ALL_ADVANCED_BOOKS.map((b) => (
                <option key={b.id} value={b.id}>
                  Book {b.id} · {b.track === 'reserve' ? '儲備' : '精進'}（{b.vocabulary.length} 詞）
                </option>
              ))}
            </optgroup>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => {
              exportFullCurriculumJson(ALL_BOOKS);
              flashNotice(`已下載完整 ${CURRICULUM_STATS.totalBooks} 冊課程 JSON`);
            }}
            className="surface-card flex flex-col gap-2 rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
          >
            <div className="flex items-center gap-2 text-[var(--accent-navy)]">
              <FileJson className="h-5 w-5" />
              <span className="font-bold">完整課程 JSON</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              含 {CURRICULUM_STATS.totalBooks} 冊、{CURRICULUM_STATS.totalPatterns} 句型、
              {CURRICULUM_STATS.totalVocab} 單字與 {CURRICULUM_STATS.totalQuizzes} 題題庫。
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              exportVocabCsv(targetVocab, exportLabel);
              flashNotice(`已下載單字表 CSV（${targetVocab.length} 詞）`);
            }}
            className="surface-card flex flex-col gap-2 rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
          >
            <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
              <FileSpreadsheet className="h-5 w-5" />
              <span className="font-bold">軍用單字表 CSV（Excel）</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              已內建 UTF-8 BOM 編碼，Excel 開啟繁體中文不亂碼，共 {targetVocab.length} 筆。
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              exportAnkiTsv(targetVocab, exportLabel);
              flashNotice(`已下載 Anki 牌組匯入檔（${targetVocab.length} 張）`);
            }}
            className="surface-card flex flex-col gap-2 rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
          >
            <div className="flex items-center gap-2 text-[var(--accent-gold)]">
              <Layers className="h-5 w-5" />
              <span className="font-bold">Anki 記憶卡 TSV</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              可直接匯入 Anki 軟體（Front / Back / IPA + 搭配詞 / 例句 / 標籤）。
            </p>
          </button>

          <button
            type="button"
            onClick={() => {
              exportProgressJson(progress);
              flashNotice('已下載個人學習進度備份 JSON');
            }}
            className="surface-card flex flex-col gap-2 rounded-xl p-4 text-left transition hover:border-gold-500 cursor-pointer"
          >
            <div className="flex items-center gap-2 text-[var(--teal-accent)]">
              <Download className="h-5 w-5" />
              <span className="font-bold">備份學習進度 JSON</span>
            </div>
            <p className="text-xs text-[var(--text-secondary)]">
              包含已修畢 {progress.completedLessons.length} 課、錯題本 {progress.wrongQuestionIds.length} 題與模擬考紀錄。
            </p>
          </button>
        </div>

        {notice && (
          <div
            role="status"
            className="badge-success flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold"
          >
            <Check className="h-4 w-4" />
            <span>{notice}</span>
          </div>
        )}

        <div className="border-t border-[var(--border-subtle)] pt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[var(--text-muted)]">
            {confirmReset ? '確定要清除所有本機學習進度、SRS 分級與錯題本？' : '管理本機儲存紀錄'}
          </div>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-500/40 px-3 py-1.5 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>重置所有學習進度</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[var(--border-strong)] px-3 py-1.5 text-xs font-semibold cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  flashNotice('已重置所有本機學習進度');
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                確認重置
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
