import { useEffect, useState } from 'react';

/** Local demo persistence only. This is not a security boundary or a backend. */
export function usePersistentState<T>(key: string, initialValue: T | (() => T)) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      if (saved !== null) return JSON.parse(saved) as T;
    } catch {
      // Ignore unavailable storage or malformed demo data and restore defaults.
    }
    return typeof initialValue === 'function' ? (initialValue as () => T)() : initialValue;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage may be disabled or full; the in-memory demo remains usable.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
