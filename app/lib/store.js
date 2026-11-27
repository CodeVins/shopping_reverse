'use client';
import { useEffect, useState, useCallback } from 'react';

const EVT = 'og-store';

function read(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const v = window.localStorage.getItem(key);
    return v == null ? fallback : JSON.parse(v);
  } catch {
    return fallback;
  }
}

export function useLocal(key, fallback) {
  const [value, setValue] = useState(fallback);
  useEffect(() => {
    setValue(read(key, fallback));
    const on = (e) => {
      if (!e.detail || e.detail === key) setValue(read(key, fallback));
    };
    window.addEventListener(EVT, on);
    window.addEventListener('storage', on);
    return () => {
      window.removeEventListener(EVT, on);
      window.removeEventListener('storage', on);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  const set = useCallback(
    (next) => {
      const cur = read(key, fallback);
      const v = typeof next === 'function' ? next(cur) : next;
      window.localStorage.setItem(key, JSON.stringify(v));
      window.dispatchEvent(new CustomEvent(EVT, { detail: key }));
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key]
  );
  return [value, set];
}

export const useHearts = () => useLocal('og_hearts', []);
export const useCart = () => useLocal('og_cart', []);
export const useUser = () => useLocal('og_user', null);
