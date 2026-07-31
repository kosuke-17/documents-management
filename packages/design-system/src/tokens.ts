/**
 * SpecificationVault デザインシステムの **唯一の正（Single Source of Truth）**。
 *
 * かつてはプロダクトごとに `tokens` を持ち `themeStyle()` で CSS 変数へ
 * 注入していたが、その「プロダクト別テーマ」機構は廃止した。
 * いまはこの 1 ファイルだけが実値を持ち、`theme.css` の `:root` と
 * Tailwind preset がここを基準に組み立てられる。
 *
 * canonical な見た目は testcase-vault のライトグラス調。
 */

export type DesignTokens = {
  bg: string;
  bgSurface: string;
  bgCard: string;
  bgElevated: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  text: string;
  textMuted: string;
  textDim: string;
  radius: string;
  radiusSm: string;
  fontDisplay: string;
  fontMono: string;
  tagBg: string;
  tagText: string;
  shadow: string;
  nodeStart: string;
  nodeEnd: string;
  nodeError: string;
};

/** CSS 変数名（`--bg` 等）への対応表。`theme.css` と preset で共有する。 */
export const cssVarNames: Record<keyof DesignTokens, string> = {
  bg: "--bg",
  bgSurface: "--bg-surface",
  bgCard: "--bg-card",
  bgElevated: "--bg-elevated",
  border: "--border",
  accent: "--accent",
  accentSoft: "--accent-soft",
  accentText: "--accent-text",
  text: "--text",
  textMuted: "--text-muted",
  textDim: "--text-dim",
  radius: "--radius",
  radiusSm: "--radius-sm",
  fontDisplay: "--font-display",
  fontMono: "--font-mono",
  tagBg: "--tag-bg",
  tagText: "--tag-text",
  shadow: "--shadow",
  nodeStart: "--node-start",
  nodeEnd: "--node-end",
  nodeError: "--node-error",
};

/** canonical なライトグラストークン。 */
export const tokens: DesignTokens = {
  bg: "#E9ECF1",
  bgSurface: "rgba(255, 255, 255, 0.72)",
  bgCard: "rgba(255, 255, 255, 0.5)",
  // 編集面・選択カードなど「持ち上がった」面用の高不透明ホワイト。
  bgElevated: "rgba(255, 255, 255, 0.92)",
  border: "rgba(20, 20, 35, 0.10)",
  accent: "#2A2A33",
  accentSoft: "rgba(20, 20, 35, 0.08)",
  accentText: "#1A1A22",
  text: "#1A1A22",
  textMuted: "#52525E",
  textDim: "#71717A",
  radius: "14px",
  radiusSm: "8px",
  fontDisplay: '"Inter", sans-serif',
  fontMono: '"JetBrains Mono", monospace',
  tagBg: "rgba(20, 20, 35, 0.06)",
  tagText: "#3A3A44",
  shadow: "0 4px 24px rgba(20, 20, 35, 0.08)",
  nodeStart: "#2A2A33",
  nodeEnd: "#16A34A",
  nodeError: "#DC2626",
};
