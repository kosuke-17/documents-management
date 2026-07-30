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
 * テストケースが対応する画面のフル URL を表示し、ワンクリックでコピーできるバー。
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

  const iconBtn = {
    flex: "0 0 auto" as const,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center" as const,
    background: "transparent",
    border: "none",
    borderRadius: "var(--radius-sm)",
    color: "var(--text-muted)",
    cursor: "pointer",
  };
  const tapSize = isMobile ? { width: 40, height: 40 } : undefined;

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
            overflow: wrapBarUrl ? "visible" : "hidden",
            textOverflow: wrapBarUrl ? "clip" : "ellipsis",
            whiteSpace: wrapBarUrl ? "normal" : "nowrap",
            wordBreak: wrapBarUrl ? "break-all" : "normal",
          }}
        >
          {barUrl}
        </code>
        <button
          type="button"
          onClick={onCopy}
          title="URL をコピー"
          aria-label="URL をコピー"
          style={{ ...iconBtn, padding: isMobile ? 0 : 4, ...tapSize }}
        >
          {copied ? <Check size={iconSize} /> : <Copy size={iconSize} />}
        </button>
        {hasParams && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label="クエリパラメータを開閉"
            style={{ ...iconBtn, padding: isMobile ? 0 : "2px 6px", ...tapSize }}
          >
            <ChevronDown
              size={iconSize}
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
          {isMobile && (
            <div style={{ marginBottom: 5 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: "var(--text-muted)",
                  marginBottom: 4,
                }}
              >
                完全な URL
              </div>
              <code
                style={{
                  display: "block",
                  wordBreak: "break-all",
                  fontFamily: "var(--font-mono)",
                  fontSize: 13,
                  color: "var(--accent-text)",
                }}
              >
                {fullUrl}
              </code>
            </div>
          )}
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
