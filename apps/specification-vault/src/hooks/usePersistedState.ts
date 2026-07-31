import { useEffect, useState } from "react";

/**
 * useState と同じ使い勝手で、値を localStorage に永続化するフック。
 * 読み込み・書き込みは try/catch で握りつぶし、ストレージが使えない
 * 環境（プライベートモード等）でも通常の useState として動作する。
 */
export function usePersistedState<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw === null ? initialValue : (JSON.parse(raw) as T);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ストレージ書き込み不可でも無視する
    }
  }, [key, value]);

  return [value, setValue] as const;
}
