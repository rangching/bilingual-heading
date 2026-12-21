import { useEffect, useState } from 'react';

type StoredScheme = 'light' | 'dark' | null;

function getSystemScheme(): 'light' | 'dark' {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredScheme(): StoredScheme {
  try {
    const val = localStorage.getItem('color-scheme');
    return val === 'light' || val === 'dark' ? val : null;
  } catch {
    return null;
  }
}

function applyMetaScheme(stored: StoredScheme): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute('content', stored ?? 'light dark');
  }
}

/**
 * Implements Modern Web Guidance two-state color scheme toggle:
 * - Base state follows OS preference (no stored value, meta="light dark").
 * - Toggling picks the opposite of the currently rendered scheme.
 * - If target matches OS preference, removeItem() so site resumes following OS.
 * - Never retroactively removes stored value when OS changes later.
 */
export function useColorScheme() {
  const [stored, setStored] = useState<StoredScheme>(() => readStoredScheme());
  const [system, setSystem] = useState<'light' | 'dark'>(() => getSystemScheme());

  useEffect(() => {
    applyMetaScheme(stored);
  }, [stored]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystem(event.matches ? 'dark' : 'light');
    };
    media.addEventListener('change', handleMediaChange);
    return () => media.removeEventListener('change', handleMediaChange);
  }, []);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === 'color-scheme') {
        const next = readStoredScheme();
        setStored(next);
        applyMetaScheme(next);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const rendered: 'light' | 'dark' = stored ?? system;

  const toggleScheme = () => {
    const currentRendered = stored ?? getSystemScheme();
    const target: 'light' | 'dark' = currentRendered === 'dark' ? 'light' : 'dark';
    const currentSystem = getSystemScheme();

    if (target === currentSystem) {
      try {
        localStorage.removeItem('color-scheme');
      } catch {
        // ignore storage errors
      }
      setStored(null);
      applyMetaScheme(null);
    } else {
      try {
        localStorage.setItem('color-scheme', target);
      } catch {
        // ignore storage errors
      }
      setStored(target);
      applyMetaScheme(target);
    }
  };

  return { rendered, stored, system, toggleScheme };
}
