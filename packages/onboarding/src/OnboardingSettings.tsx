import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { createPortal } from "react-dom";
import { useOnboarding } from "./OnboardingProvider";

/** 歯車アイコン（インライン SVG・依存追加を避ける）。 */
function GearIcon({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  );
}

/** 再生アイコン。 */
function PlayIcon({ size = 13 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

const rowStyle: CSSProperties = {
  width: "100%",
  display: "flex",
  alignItems: "center",
  gap: 8,
  background: "transparent",
  border: "none",
  color: "var(--text-dim)",
  fontSize: 12,
  fontWeight: 600,
  padding: "8px 4px",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
};

/**
 * 左サイドバー下部に置く「歯車 + 設定」エントリ。クリックでポップオーバーを
 * 開き、「ツアーを再生」ボタンでオンボーディングを最初から再生する。
 *
 * ポップオーバーはサイドバーの overflow:hidden に閉じ込められないよう
 * body へ portal して fixed 配置する（ボタンの上側に出す）。
 */
export function OnboardingSettings({ label = "設定" }: { label?: string }) {
  const { restart } = useOnboarding();
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement>(null);
  const replayRef = useRef<HTMLButtonElement>(null);
  const [anchor, setAnchor] = useState<{ left: number; bottom: number } | null>(null);

  const computeAnchor = () => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) setAnchor({ left: r.left, bottom: window.innerHeight - r.top });
  };

  // 閉じてフォーカスを歯車ボタンへ戻す（キーボード操作の迷子防止）。
  const close = () => {
    setOpen(false);
    btnRef.current?.focus();
  };

  const toggle = () => {
    if (open) {
      close();
      return;
    }
    computeAnchor();
    setOpen(true);
  };

  // 開いている間: 外側クリック / Esc で閉じ、リサイズ・スクロールで位置を追従する。
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!btnRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    // ポップオーバー自身のクリックは止めるので、document への伝播で閉じる。
    window.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", computeAnchor);
    window.addEventListener("scroll", computeAnchor, true);
    return () => {
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", computeAnchor);
      window.removeEventListener("scroll", computeAnchor, true);
    };
  }, [open]);

  // 開いたらポップオーバー内の再生ボタンへフォーカスを移す。
  useEffect(() => {
    if (open) replayRef.current?.focus();
  }, [open]);

  const replay = () => {
    setOpen(false);
    restart();
  };

  return (
    <div
      style={{
        padding: "8px 12px",
        borderTop: "1px solid rgba(20,20,35,0.07)",
      }}
    >
      <button
        ref={btnRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        style={{ ...rowStyle, color: open ? "var(--text)" : "var(--text-dim)" }}
      >
        <GearIcon />
        <span>{label}</span>
      </button>

      {open &&
        anchor &&
        createPortal(
          <div
            onMouseDown={(e) => e.stopPropagation()}
            role="dialog"
            aria-label="設定"
            style={{
              position: "fixed",
              left: anchor.left,
              bottom: anchor.bottom + 6,
              zIndex: 1200,
              width: 200,
              padding: 8,
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-sm)",
              boxShadow: "0 12px 32px rgba(20,20,35,0.22)",
              fontFamily: "var(--font-display)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: "var(--text-dim)",
                padding: "2px 6px 6px",
              }}
            >
              ヘルプ
            </div>
            <button
              ref={replayRef}
              type="button"
              onClick={replay}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                border: "none",
                color: "var(--text)",
                fontSize: 12,
                fontWeight: 600,
                padding: "8px 6px",
                borderRadius: "var(--radius-sm)",
                cursor: "pointer",
                textAlign: "left",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--accent-soft)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              <PlayIcon />
              <span>ツアーを再生</span>
            </button>
          </div>,
          document.body,
        )}
    </div>
  );
}
