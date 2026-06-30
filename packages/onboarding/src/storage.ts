/**
 * 「ツアーを見たか」フラグの永続化。読み書きは try/catch で握りつぶし、
 * localStorage が使えない環境（プライベートモード等）でも例外を投げない。
 */

export function readSeen(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
}

export function writeSeen(key: string, seen: boolean): void {
  try {
    if (seen) window.localStorage.setItem(key, "1");
    else window.localStorage.removeItem(key);
  } catch {
    // ストレージ書き込み不可でも無視する
  }
}
