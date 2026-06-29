import type { QueryParam } from "../../types";

/**
 * 仕様書が対応する画面の URL（パス）とクエリパラメータを表示する情報ブロック。
 * url / queryParams のどちらも無ければ何も描画しない。
 */
export function ScreenInfo({ url, queryParams }: { url?: string; queryParams?: QueryParam[] }) {
  const hasParams = !!queryParams && queryParams.length > 0;
  if (!url && !hasParams) return null;

  return (
    <div className="mx-auto mb-4 max-w-5xl">
      <div className="rounded-app border border-app-border bg-app-card px-4 py-3">
        {url && (
          <div className="flex items-baseline gap-2">
            <span className="shrink-0 text-xs font-semibold text-app-muted">URL</span>
            <code className="break-all font-mono text-sm text-app-accent-text">{url}</code>
          </div>
        )}
        {hasParams && (
          <div className={url ? "mt-2.5" : ""}>
            <div className="mb-1.5 text-xs font-semibold text-app-muted">クエリパラメータ</div>
            <div className="space-y-1">
              {queryParams!.map((q) => (
                <div key={q.key} className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <code className="font-mono text-sm font-semibold text-app-accent-text">
                    {q.key}
                  </code>
                  {q.value && (
                    <span className="font-mono text-xs text-app-muted">= {q.value}</span>
                  )}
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
