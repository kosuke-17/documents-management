import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import { createPortal } from "react-dom";
import type { TourPlacement, TourStep } from "./types";
import type { Rect } from "./useTargetRect";

/** 対象を囲む余白（spotlight の切り抜きを少し大きく見せる）。 */
const PAD = 6;
/** spotlight と吹き出しの間隔。 */
const GAP = 12;
/** 画面端からの最小マージン。 */
const MARGIN = 12;
/** 周囲を暗転させるスクリム色。 */
const SCRIM = "rgba(20,20,35,0.55)";
/** ダイアログ内のフォーカス可能要素セレクタ。 */
const FOCUSABLE =
  'button:not([disabled]),[href],input,select,textarea,[tabindex]:not([tabindex="-1"])';
const TITLE_ID = "sv-onboarding-title";
const BODY_ID = "sv-onboarding-body";

type Box = { top: number; left: number; width: number; height: number };

type Props = {
  rect: Rect | null;
  step: TourStep;
  index: number;
  total: number;
  isFirst: boolean;
  isLast: boolean;
  onPrev: () => void;
  onNext: () => void;
  onSkip: () => void;
};

function chooseBest(box: Box, tip: { w: number; h: number }, pref: TourPlacement): TourPlacement {
  if (pref !== "auto") return pref;
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const below = vh - (box.top + box.height);
  const above = box.top;
  const right = vw - (box.left + box.width);
  const left = box.left;
  if (below >= tip.h + GAP) return "bottom";
  if (above >= tip.h + GAP) return "top";
  if (right >= tip.w + GAP) return "right";
  if (left >= tip.w + GAP) return "left";
  return "bottom";
}

function place(box: Box, tip: { w: number; h: number }, placement: TourPlacement) {
  let top: number;
  let left: number;
  switch (placement) {
    case "top":
      top = box.top - GAP - tip.h;
      left = box.left;
      break;
    case "left":
      top = box.top;
      left = box.left - GAP - tip.w;
      break;
    case "right":
      top = box.top;
      left = box.left + box.width + GAP;
      break;
    default: // bottom
      top = box.top + box.height + GAP;
      left = box.left;
  }
  // 画面内に収める。
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  left = Math.max(MARGIN, Math.min(left, vw - tip.w - MARGIN));
  top = Math.max(MARGIN, Math.min(top, vh - tip.h - MARGIN));
  return { top, left };
}

export function Spotlight({
  rect,
  step,
  index,
  total,
  isFirst,
  isLast,
  onPrev,
  onNext,
  onSkip,
}: Props) {
  const tipRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const [pos, setPos] = useState<{ top: number; left: number } | null>(null);
  const centered = !rect;

  useLayoutEffect(() => {
    if (centered) {
      setPos(null);
      return;
    }
    const el = tipRef.current;
    if (!el) return;
    const tip = { w: el.offsetWidth, h: el.offsetHeight };
    const box: Box = {
      top: rect!.top - PAD,
      left: rect!.left - PAD,
      width: rect!.width + PAD * 2,
      height: rect!.height + PAD * 2,
    };
    const placement = chooseBest(box, tip, step.placement ?? "auto");
    setPos(place(box, tip, placement));
  }, [rect, centered, step.placement, index]);

  // ツアー起動時にダイアログ内へフォーカスを移し、終了時に元の要素へ戻す。
  // マウント/アンマウントはツアーの開始/終了と一致する（実行中は再マウントしない）。
  useEffect(() => {
    const prevFocused = document.activeElement as HTMLElement | null;
    nextRef.current?.focus();
    return () => {
      // 元の要素がまだ DOM 上にあればフォーカスを戻す。
      if (prevFocused && document.contains(prevFocused)) prevFocused.focus();
    };
  }, []);

  // Tab をダイアログ内に閉じ込めるフォーカストラップ。
  const onTrapKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "Tab") return;
    const panel = tipRef.current;
    if (!panel) return;
    const items = Array.from(panel.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (!panel.contains(active)) {
      e.preventDefault();
      first.focus();
    } else if (e.shiftKey && active === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const ring: CSSProperties | null = rect
    ? {
        position: "fixed",
        top: rect.top - PAD,
        left: rect.left - PAD,
        width: rect.width + PAD * 2,
        height: rect.height + PAD * 2,
        borderRadius: 10,
        boxShadow: `0 0 0 3px rgba(255,255,255,0.9), 0 0 0 9999px ${SCRIM}`,
        pointerEvents: "none",
        transition: "all 0.18s ease",
        zIndex: 9001,
      }
    : null;

  const tipStyle: CSSProperties = {
    position: "fixed",
    zIndex: 9002,
    width: "min(320px, calc(100vw - 24px))",
    boxSizing: "border-box",
    padding: 16,
    background: "var(--bg-elevated)",
    border: "1px solid var(--border)",
    borderRadius: "var(--radius)",
    boxShadow: "0 16px 48px rgba(20,20,35,0.28)",
    fontFamily: "var(--font-display)",
    color: "var(--text)",
    // 計測前（pos 未確定）はちらつき防止で隠す。中央モード時は中央へ。
    ...(centered
      ? { top: "50%", left: "50%", transform: "translate(-50%,-50%)" }
      : pos
        ? { top: pos.top, left: pos.left }
        : { top: -9999, left: -9999 }),
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={TITLE_ID}
      aria-describedby={BODY_ID}
      onKeyDown={onTrapKeyDown}
    >
      {/* クリックを遮るバックドロップ。中央モード時のみ自前で暗転する
          （spotlight 時は ring の box-shadow が暗転を担う）。 */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9000,
          background: centered ? SCRIM : "transparent",
          cursor: "default",
        }}
      />
      {ring && <div style={ring} />}
      <div ref={tipRef} style={tipStyle}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--text-dim)" }}>
            {index + 1} / {total}
          </span>
          <button
            type="button"
            onClick={onSkip}
            aria-label="ツアーを閉じる"
            style={{
              border: "none",
              background: "transparent",
              color: "var(--text-dim)",
              cursor: "pointer",
              fontSize: 16,
              lineHeight: 1,
              padding: 2,
            }}
          >
            ×
          </button>
        </div>

        {/* ステップ切替をスクリーンリーダへ通知するライブ領域。 */}
        <div aria-live="polite">
          <div id={TITLE_ID} style={{ fontSize: 15, fontWeight: 700, marginBottom: 6 }}>
            {step.title}
          </div>
          <div id={BODY_ID} style={{ fontSize: 13, lineHeight: 1.6, color: "var(--text-muted)" }}>
            {step.body}
          </div>
        </div>

        <div style={{ display: "flex", gap: 5, margin: "12px 0 12px" }}>
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              style={{
                width: i === index ? 16 : 6,
                height: 6,
                borderRadius: 3,
                background: i === index ? "var(--accent)" : "var(--accent-soft)",
                transition: "width 0.18s ease",
              }}
            />
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <button
            type="button"
            onClick={onSkip}
            style={{
              border: "none",
              background: "transparent",
              color: "var(--text-dim)",
              fontSize: 12,
              cursor: "pointer",
              padding: "6px 4px",
            }}
          >
            スキップ
          </button>
          <div style={{ display: "flex", gap: 8 }}>
            {!isFirst && (
              <button
                type="button"
                onClick={onPrev}
                style={{
                  border: "1px solid var(--border)",
                  background: "transparent",
                  color: "var(--text-muted)",
                  fontSize: 12,
                  fontWeight: 600,
                  borderRadius: "var(--radius-sm)",
                  padding: "6px 12px",
                  cursor: "pointer",
                }}
              >
                戻る
              </button>
            )}
            <button
              ref={nextRef}
              type="button"
              onClick={onNext}
              style={{
                border: "1px solid var(--accent)",
                background: "var(--accent)",
                color: "#FFFFFF",
                fontSize: 12,
                fontWeight: 700,
                borderRadius: "var(--radius-sm)",
                padding: "6px 14px",
                cursor: "pointer",
              }}
            >
              {isLast ? "完了" : "次へ"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
