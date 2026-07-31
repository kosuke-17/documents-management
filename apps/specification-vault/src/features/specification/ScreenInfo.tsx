import { useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import type { QueryParam } from "../../types";

// 仕様化対象（実プロジェクト）の画面オリジン。今は固定値で持つ。
const SCREEN_ORIGIN = "http://localhost:3000";

/** origin + パス + クエリ文字列を結合したフル URL を組み立てる。 */
export function buildScreenUrl(url: string, queryParams?: QueryParam[]) {
  const qs =
    queryParams && queryParams.length > 0
      ? "?" + queryParams.map((q) => (q.value ? `${q.key}=${q.value}` : q.key)).join("&")
      : "";
  return `${SCREEN_ORIGIN}${url}${qs}`;
}

/**
 * 仕様書が対応する画面のフル URL を表示し、ワンクリックでコピーできるバー。
 * PC は 1 行（truncate＋ホバーで全文）。スマホはホバー不可なので、パラメータが
 * ある場合はバーにパスだけ出し、展開部にフル URL 全文（折返し）とパラメータ詳細を
 * 入れる。パラメータが無い場合はバー内でフル URL を折返し表示する。
 * url が無ければ何も描画しない。
 */
export function ScreenInfo({
  url,
  queryParams,
  isMobile,
}: {
  url?: string;
  queryParams?: QueryParam[];
  isMobile?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const [open, setOpen] = useState(false);
  if (!url) return null;

  const hasParams = !!queryParams && queryParams.length > 0;
  const fullUrl = buildScreenUrl(url, queryParams);
  const onCopy = () => {
    void navigator.clipboard?.writeText(fullUrl);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  // スマホ＋パラメータありはバーにパスのみ。それ以外はフル URL。
  const barUrl = isMobile && hasParams ? url : fullUrl;
  // スマホ＋パラメータ無しはバー内でフル URL を折返し表示。
  const wrapBarUrl = isMobile && !hasParams;
  const iconSize = isMobile ? 16 : 14;
  const btnBase =
    "shrink-0 inline-flex items-center justify-center rounded-app-sm text-app-muted transition-colors hover:bg-app-accent-soft hover:text-app-accent-text";

  return (
    <div className="mx-auto mb-4 max-w-5xl">
      <div className="rounded-app border border-app-border bg-app-card">
        <div className="flex items-center gap-2 px-3 py-1.5">
          <span className="shrink-0 text-xs font-semibold text-app-muted">URL</span>
          <code
            className={`min-w-0 flex-1 font-mono text-sm text-app-accent-text ${wrapBarUrl ? "break-all" : "truncate"}`}
            title={fullUrl}
          >
            {barUrl}
          </code>
          <button
            type="button"
            onClick={onCopy}
            title="URL をコピー"
            aria-label="URL をコピー"
            className={`${btnBase} ${isMobile ? "h-10 w-10" : "p-1"}`}
          >
            {copied ? <Check size={iconSize} /> : <Copy size={iconSize} />}
          </button>
          {hasParams && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label="クエリパラメータを開閉"
              className={`${btnBase} ${isMobile ? "h-10 w-10" : "px-1.5 py-0.5"}`}
            >
              <ChevronDown
                size={iconSize}
                className="transition-transform"
                style={{ transform: open ? "rotate(180deg)" : "none" }}
              />
            </button>
          )}
        </div>
        {hasParams && open && (
          <div className="border-t border-app-border px-3 py-2">
            {isMobile && (
              <div className="mb-2">
                <div className="mb-1 text-xs font-semibold text-app-muted">完全な URL</div>
                <code className="block break-all font-mono text-xs text-app-accent-text">
                  {fullUrl}
                </code>
              </div>
            )}
            <div className="space-y-1">
              {queryParams!.map((q) => (
                <div key={q.key} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <code className="font-mono text-sm font-semibold text-app-accent-text">
                    {q.key}
                  </code>
                  {q.value && <span className="font-mono text-xs text-app-muted">= {q.value}</span>}
                  {q.description && <span className="text-xs text-app-dim">{q.description}</span>}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
