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
 * テストケースが対応する画面のフル URL を 1 行で表示し、ワンクリックでコピーできるバー。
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

  const iconBtn = {
    flex: "0 0 auto" as const,
    display: "inline-flex",
    alignItems: "center",
    background: "transparent",
    border: "none",
    borderRadius: "var(--radius-sm)",
    color: "var(--text-muted)",
    cursor: "pointer",
  };

  return (
    <div
      style={{
        flex: "0 0 auto",
        borderBottom: "1px solid var(--border)",
        background: "var(--bg-card)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 16px" }}>
        <span
          style={{ flex: "0 0 auto", fontSize: 11, fontWeight: 600, color: "var(--text-muted)" }}
        >
          URL
        </span>
        <code
          title={fullUrl}
          style={{
            flex: 1,
            minWidth: 0,
            fontFamily: "var(--font-mono)",
            fontSize: 13,
            color: "var(--accent-text)",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {fullUrl}
        </code>
        <button
          type="button"
          onClick={onCopy}
          title="URL をコピー"
          aria-label="URL をコピー"
          style={{ ...iconBtn, padding: 4 }}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
        {hasParams && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            style={{ ...iconBtn, gap: 4, padding: "2px 6px", fontSize: 11, fontWeight: 600 }}
          >
            パラメータ {queryParams!.length}
            <ChevronDown
              size={13}
              style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.12s" }}
            />
          </button>
        )}
      </div>
      {hasParams && open && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 3,
            padding: "8px 16px",
            borderTop: "1px solid var(--border)",
          }}
        >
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
      )}
    </div>
  );
}
