import { useState } from "react";
import { Check, ChevronDown, Copy } from "lucide-react";
import type { QueryParam } from "../../types";

// 仕様化対象（実プロダクト）の画面オリジン。今は固定値で持つ。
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
 * 仕様書が対応する画面のフル URL を 1 行で表示し、ワンクリックでコピーできるバー。
 * クエリパラメータがある場合は「パラメータ N」トグルを出し、開くと各パラメータの
 * key=value と説明を一覧表示する（既定は閉じ）。url が無ければ何も描画しない。
 */
export function ScreenInfo({ url, queryParams }: { url?: string; queryParams?: QueryParam[] }) {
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

  return (
    <div className="mx-auto mb-4 max-w-5xl">
      <div className="rounded-app border border-app-border bg-app-card">
        <div className="flex items-center gap-2 px-3 py-1.5">
          <span className="shrink-0 text-xs font-semibold text-app-muted">URL</span>
          <code
            className="min-w-0 flex-1 truncate font-mono text-sm text-app-accent-text"
            title={fullUrl}
          >
            {fullUrl}
          </code>
          <button
            type="button"
            onClick={onCopy}
            title="URL をコピー"
            aria-label="URL をコピー"
            className="shrink-0 rounded-app-sm p-1 text-app-muted transition-colors hover:bg-app-accent-soft hover:text-app-accent-text"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
          </button>
          {hasParams && (
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              className="shrink-0 inline-flex items-center gap-1 rounded-app-sm px-1.5 py-0.5 text-xs font-medium text-app-muted transition-colors hover:bg-app-accent-soft hover:text-app-accent-text"
            >
              パラメータ {queryParams!.length}
              <ChevronDown
                size={13}
                className="transition-transform"
                style={{ transform: open ? "rotate(180deg)" : "none" }}
              />
            </button>
          )}
        </div>
        {hasParams && open && (
          <div className="space-y-1 border-t border-app-border px-3 py-2">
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
        )}
      </div>
    </div>
  );
}
