/**
 * 意味（ステータス・キーワード）を表す固定色。
 *
 * これらはテーマ（ライト/ダーク）に追従させず、「記号」として一定に保つ。
 * specification-vault / testcase-vault が各々ハードコードしていた色をここへ集約し、
 * 値の正を 1 箇所にする。各アプリは自分の型に合わせた薄いラッパーで参照する。
 */

/** Specification のレビュー状態（specification-vault） */
export const specificationStatusColor = {
  approved: "#16A34A",
  review: "#D97706",
  draft: "#94A3B8",
} as const;

/** ステップ実行ステータス（testcase-vault） */
export const stepStatusColor = {
  pass: "#22C55E",
  fail: "#EF4444",
  pending: "#C4C4CC",
  running: "#9A9AA4",
  skip: "#B0B0B8",
} as const;

/** テストケースの最終実行ステータス（testcase-vault） */
export const runStatusColor = {
  pass: "#16A34A",
  fail: "#DC2626",
  partial: "#D97706",
  none: "#C4C4CC",
} as const;

/** シナリオ単位ステータス（testcase-vault） */
export const scenarioStatusColor = {
  pass: "#16A34A",
  fail: "#DC2626",
  partial: "#D97706",
  running: "#9A9AA4",
  pending: "#C4C4CC",
} as const;

/** Gherkin キーワードのハイライト色（ライトテーマ用） */
export const gherkinKeywordColor = {
  Given: "#2F8F5B",
  When: "#3B6FA8",
  Then: "#8A6D2E",
  And: "#A0A0AC",
  But: "#A0A0AC",
} as const;

/** 補助テキストの固定トーン（testcase-vault のライトグラス由来） */
export const inkColor = {
  text: "#1A1A22",
  textMuted: "#52525E",
  textDim: "#71717A",
  placeholder: "#9A9AA4",
  ink: "#2A2A33",
  desc: "#3A3A44",
} as const;
