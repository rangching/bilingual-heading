import { useEffect, useMemo, useRef, useState } from 'react';
import { Anchor, BookOpen, Search, Volume2, X } from 'lucide-react';
import { ALL_ADVANCED_BOOKS, ALL_BOOKS, ALL_VOCAB } from '../data/books';
import { MILITARY_ACRONYMS } from '../data/navyReference';
import type { SpeechRate } from '../types/curriculum';
import { speakText } from '../utils/speech';

interface SearchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  speechRate: SpeechRate;
  onJumpToBook: (bookId: number, lessonNumber?: 1 | 2 | 3 | 4) => void;
}

export function SearchDialog({
  isOpen,
  onClose,
  speechRate,
  onJumpToBook,
}: SearchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      // showModal 會把焦點給第一個按鈕（關閉鈕），所以自己移到輸入框
      inputRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Safari fallback for closedby="any" light dismiss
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

  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (!normalized) {
      return {
        vocab: ALL_VOCAB.filter((v) => v.isNavySpecial).slice(0, 6),
        lessons: [],
        acronyms: MILITARY_ACRONYMS.slice(0, 4),
      };
    }

    const vocab = ALL_VOCAB.filter(
      (v) =>
        v.word.toLowerCase().includes(normalized) ||
        v.meaningZh.toLowerCase().includes(normalized) ||
        v.exampleEn.toLowerCase().includes(normalized)
    ).slice(0, 12);

    const basicLessons = ALL_BOOKS.flatMap((book) =>
      book.lessons
        .filter(
          (l) =>
            l.titleEn.toLowerCase().includes(normalized) ||
            l.titleZh.toLowerCase().includes(normalized) ||
            l.patterns.some(
              (p) =>
                p.titleEn.toLowerCase().includes(normalized) ||
                p.formula.toLowerCase().includes(normalized) ||
                p.tenseTag.toLowerCase().includes(normalized)
            )
        )
        .map((lesson) => ({
          id: lesson.id,
          bookId: book.id,
          lessonNumber: lesson.lessonNumber,
          title: `Book ${book.id} · Lesson ${lesson.lessonNumber} — ${lesson.titleEn}`,
          subtitle: lesson.titleZh,
        }))
    );

    const advLessons = ALL_ADVANCED_BOOKS.filter(
      (b) =>
        b.titleEn.toLowerCase().includes(normalized) ||
        b.titleZh.toLowerCase().includes(normalized) ||
        b.primaryTense.toLowerCase().includes(normalized) ||
        b.patterns.some(
          (p) =>
            p.titleEn.toLowerCase().includes(normalized) ||
            p.formula.toLowerCase().includes(normalized) ||
            p.tenseTag.toLowerCase().includes(normalized)
        )
    ).map((b) => ({
      id: `adv-${b.id}`,
      bookId: b.id,
      lessonNumber: 1 as const,
      title: `Book ${b.id}（${b.track === 'reserve' ? '儲備班' : '精進班'}）— ${b.titleEn}`,
      subtitle: b.titleZh,
    }));

    const lessons = [...basicLessons, ...advLessons].slice(0, 8);

    const acronyms = MILITARY_ACRONYMS.filter(
      (a) =>
        a.abbr.toLowerCase().includes(normalized) ||
        a.fullEn.toLowerCase().includes(normalized) ||
        a.meaningZh.toLowerCase().includes(normalized)
    ).slice(0, 6);

    return { vocab, lessons, acronyms };
  }, [normalized]);

  const handleCloseEvent = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = '';
    onClose();
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="search-dialog-title"
      onClose={handleCloseEvent}
      className="app-dialog"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[#0a1e3d] px-5 py-4 text-white">
        <div className="flex items-center gap-2.5">
          <Search className="h-5 w-5 text-gold-300" />
          <h1 id="search-dialog-title" className="text-base font-bold">
            全域搜尋（Books 1–30 教材 / 單字 / 縮寫）
          </h1>
        </div>
        <form method="dialog">
          <button
            type="submit"
            aria-label="關閉搜尋視窗"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </form>
      </div>

      <div className="border-b border-[var(--border-subtle)] p-4">
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="輸入關鍵字，例如：galley、Present Perfect、would you mind、OOD..."
          aria-label="搜尋教材關鍵字"
          className="w-full rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-gold-500 focus:outline-none"
        />
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-5 scroller">
        {results.lessons.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              符合的課次與句型 ({results.lessons.length})
            </p>
            <div className="space-y-2">
              {results.lessons.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onJumpToBook(item.bookId, item.lessonNumber);
                    dialogRef.current?.close();
                  }}
                  className="surface-elevated flex w-full items-center justify-between rounded-lg p-3 text-left transition hover:border-gold-500 cursor-pointer"
                >
                  <div className="flex items-start gap-2.5">
                    <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-navy)]" />
                    <div>
                      <p className="text-sm font-bold text-[var(--text-primary)]">{item.title}</p>
                      <p className="text-xs text-[var(--text-secondary)]">{item.subtitle}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {results.vocab.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              {normalized ? `符合的軍用單字 (${results.vocab.length})` : '推薦海軍特化單字'}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {results.vocab.map((item) => (
                <div
                  key={item.id}
                  className="surface-elevated flex items-start justify-between gap-2 rounded-lg p-3"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onJumpToBook(item.bookId, item.lessonNumber as 1 | 2 | 3 | 4);
                      dialogRef.current?.close();
                    }}
                    className="flex-1 text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-1.5">
                      <span lang="en" className="font-bold text-[var(--text-primary)]">{item.word}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {item.ipa}
                      </span>
                      {item.isNavySpecial && (
                        <Anchor className="h-3 w-3 text-[var(--accent-gold)]" aria-label="海軍特化詞" />
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {item.meaningZh} · B{item.bookId}L{item.lessonNumber}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => speakText(item.word, speechRate)}
                    aria-label={`朗讀 ${item.word}`}
                    className="rounded-md inline-flex h-9 w-9 items-center justify-center text-[var(--accent-navy)] hover:bg-[var(--bg-surface)] cursor-pointer"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {results.acronyms.length > 0 && (
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              軍用縮寫 ({results.acronyms.length})
            </p>
            <div className="space-y-2">
              {results.acronyms.map((ac) => (
                <div key={ac.abbr} className="surface-elevated rounded-lg p-3 text-xs">
                  <span className="font-mono font-bold text-[var(--accent-navy)]">{ac.abbr}</span>
                  <span className="mx-2 text-[var(--text-muted)]">—</span>
                  <span lang="en" className="font-medium text-[var(--text-primary)]">{ac.fullEn}</span>
                  <p className="mt-1 text-[var(--text-secondary)]">{ac.meaningZh}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {normalized &&
          results.vocab.length === 0 &&
          results.lessons.length === 0 &&
          results.acronyms.length === 0 && (
            <div role="status" className="py-10 text-center text-sm text-[var(--text-muted)]">
              找不到與「{query}」相符的課程或單字，請嘗試其他關鍵字。
            </div>
          )}
      </div>
    </dialog>
  );
}
