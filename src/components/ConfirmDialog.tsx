import { useEffect, useRef, type ReactNode } from 'react';

interface ConfirmDialogProps {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  onConfirm: () => void;
  onCancel: () => void;
}

/** 掛載就開啟、卸載就關閉；按 Esc 等同取消，焦點預設停在取消鈕。 */
export function ConfirmDialog({
  title,
  children,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    cancelRef.current?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      role="alertdialog"
      aria-labelledby="confirm-dialog-title"
      aria-describedby="confirm-dialog-body"
      onCancel={(e) => {
        e.preventDefault();
        onCancel();
      }}
      onClose={() => {
        // 連按兩次 Esc 時瀏覽器會略過 onCancel 的攔截直接關閉
        if (!dialogRef.current?.open) onCancel();
      }}
      className="app-dialog max-w-sm"
    >
      <div className="space-y-4 p-5">
        <h1 id="confirm-dialog-title" className="text-base font-extrabold text-[var(--text-primary)]">
          {title}
        </h1>
        <div
          id="confirm-dialog-body"
          className="space-y-1 text-sm leading-relaxed text-[var(--text-secondary)]"
        >
          {children}
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="min-h-11 rounded-lg border border-[var(--border-strong)] px-4 text-sm font-bold cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-11 rounded-lg bg-gold-400 px-4 text-sm font-extrabold text-navy-950 hover:bg-gold-300 cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
