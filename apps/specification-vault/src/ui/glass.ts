import type { CSSProperties } from "react";

/**
 * testcase-vault のライトグラス調シェルをピクセル一致で移植するための
 * インラインスタイル定義（SSoT は testcase-vault の各コンポーネント）。
 *
 * デザイントークン（色・角丸）は本来 @specificationvault/design-system が正だが、
 * ここでは「見た目を testcase-vault に完全一致させる」という要件のため、
 * testcase-vault と同じ生の rgba/hex をそのまま採用している。
 */

// testcase-vault が多用する確定色（inkColor 系）
export const c = {
  ink: "#1A1A22",
  dim: "#71717A",
  faint: "#9A9AA4",
  placeholder: "#B6B6BE",
  tagBg: "rgba(20,20,35,0.05)",
  tagText: "#52525E",
} as const;

// 詳細パネル（testcase-vault App.tsx panelStyle）
export const panelStyle: CSSProperties = {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  height: "100%",
  minWidth: 0,
  borderRadius: 12,
  overflow: "hidden",
  background: "rgba(255,255,255,0.68)",
  backdropFilter: "blur(22px) saturate(160%)",
  WebkitBackdropFilter: "blur(22px) saturate(160%)",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.8)",
};

// リストパネル（testcase-vault TestCaseList 外枠）
export const listPanelStyle = (isMobile: boolean): CSSProperties => ({
  width: isMobile ? "100%" : 220,
  flex: isMobile ? "1 1 auto" : "0 0 220px",
  borderRadius: 12,
  overflow: "hidden",
  background: "rgba(255,255,255,0.55)",
  backdropFilter: "blur(24px) saturate(180%)",
  WebkitBackdropFilter: "blur(24px) saturate(180%)",
  border: "1px solid rgba(255,255,255,0.7)",
  boxShadow: "0 8px 24px rgba(20,20,35,0.10), inset 0 1px 0 rgba(255,255,255,0.85)",
  display: "flex",
  flexDirection: "column",
  height: "100%",
  minHeight: 0,
});

// 検索ボックス／セレクト（testcase-vault TestCaseList inputStyle）
export const inputStyle: CSSProperties = {
  width: "100%",
  background: "rgba(255,255,255,0.7)",
  border: "1px solid rgba(20,20,35,0.10)",
  color: "#1A1A22",
  fontSize: 12,
  padding: "6px 8px",
  borderRadius: 8,
  outline: "none",
  boxShadow: "0 1px 2px rgba(20,20,35,0.04)",
};

// 詳細パネルのタブ（testcase-vault TestCaseDetail tabStyle）
export const tabStyle = (active: boolean): CSSProperties => ({
  background: "transparent",
  border: "none",
  borderBottom: `2px solid ${active ? "#1A1A22" : "transparent"}`,
  color: active ? "#1A1A22" : "#71717A",
  fontSize: 13,
  fontWeight: 600,
  padding: "4px 0 8px",
  cursor: "pointer",
  transition: "color 0.12s",
});

// 外側コンテナ（testcase-vault App.tsx）
export const shellStyle = (isMobile: boolean): CSSProperties =>
  isMobile
    ? { display: "flex", padding: 12, height: "100vh", width: "100vw", overflow: "hidden" }
    : {
        display: "flex",
        gap: 12,
        padding: 12,
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        fontSize: 13,
      };
