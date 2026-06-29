import type { QueryParam } from "../../types";

/**
 * テストケースが対応する画面の URL（パス）とクエリパラメータを表示する情報ブロック。
 * url / queryParams のどちらも無ければ何も描画しない。
 */
export function ScreenInfo({ url, queryParams }: { url?: string; queryParams?: QueryParam[] }) {
  const hasParams = !!queryParams && queryParams.length > 0;
  if (!url && !hasParams) return null;

  return (
    <div
      style={{
        flex: "0 0 auto",
        padding: "10px 16px",
        borderBottom: "1px solid rgba(20,20,35,0.07)",
        background: "var(--bg-card)",
      }}
    >
      {url && (
        <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)" }}>URL</span>
          <code
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 13,
              color: "var(--accent-text)",
              wordBreak: "break-all",
            }}
          >
            {url}
          </code>
        </div>
      )}
      {hasParams && (
        <div style={{ marginTop: url ? 8 : 0 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 600,
              color: "var(--text-muted)",
              marginBottom: 4,
            }}
          >
            クエリパラメータ
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {queryParams!.map((q) => (
              <div
                key={q.key}
                style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: 8 }}
              >
                <code
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--accent-text)",
                  }}
                >
                  {q.key}
                </code>
                {q.value && (
                  <span
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: 11,
                      color: "var(--text-muted)",
                    }}
                  >
                    = {q.value}
                  </span>
                )}
                {q.description && (
                  <span style={{ fontSize: 11, color: "var(--text-dim)" }}>{q.description}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
