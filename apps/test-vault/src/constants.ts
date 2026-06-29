import type { RunStatus, ScenarioStatus, StepResult, StepStatus } from "./types";

/**
 * TestVault のデザイントークン（ライトグラス）。
 * プロトタイプ TestVault.dc.html の配色をそのまま採用する。
 * Gherkin キーワード色・ステータス色は意味の記号として固定値で管理する。
 */
export const colors = {
  text: "#1A1A22",
  textMuted: "#52525E",
  textDim: "#71717A",
  placeholder: "#9A9AA4",
  ink: "#2A2A33",
  desc: "#3A3A44",
};

// Gherkin キーワードのハイライト色（固定値）
export function kwColor(kw: string): string {
  return (
    (
      {
        Given: "#2F8F5B",
        When: "#3B6FA8",
        Then: "#8A6D2E",
        And: "#A0A0AC",
        But: "#A0A0AC",
      } as Record<string, string>
    )[kw] ?? "#A0A0AC"
  );
}

// ステップ実行ステータスの色（固定値）
export function statusColor(status: StepStatus): string {
  return (
    (
      {
        pass: "#22C55E",
        fail: "#EF4444",
        pending: "#C4C4CC",
        running: "#9A9AA4",
        skip: "#B0B0B8",
      } as Record<string, string>
    )[status] ?? "#C4C4CC"
  );
}

// テストケースの最終実行ステータスを表すバッジ／ドット色
export function runStatusColor(status: RunStatus | "none"): string {
  return (
    {
      pass: "#16A34A",
      fail: "#DC2626",
      partial: "#D97706",
      none: "#C4C4CC",
    } as Record<string, string>
  )[status];
}

// シナリオ単位ステータスのドット／ピル色（固定値）
export function scenarioStatusColor(status: ScenarioStatus): string {
  return (
    {
      pass: "#16A34A",
      fail: "#DC2626",
      partial: "#D97706",
      running: "#9A9AA4",
      pending: "#C4C4CC",
    } as Record<string, string>
  )[status];
}

// シナリオの現在ステータスをステップ列から導出する（実行タブ・カードのライブ表示用）
export function scenarioStatus(steps: StepResult[]): ScenarioStatus {
  if (steps.length === 0) return "pending";
  if (steps.some((s) => s.status === "running")) return "running";
  if (steps.every((s) => s.status === "pending")) return "pending";
  const pass = steps.filter((s) => s.status === "pass").length;
  const fail = steps.filter((s) => s.status === "fail").length;
  if (fail === 0 && pass === steps.length) return "pass";
  if (pass === 0 && fail === steps.length) return "fail";
  return "partial";
}

// 保存用の RunStatus ロールアップ（pending を含まない確定スナップショット向け）
export function rollupRunStatus(steps: StepResult[]): RunStatus {
  const pass = steps.filter((s) => s.status === "pass").length;
  const fail = steps.filter((s) => s.status === "fail").length;
  return fail === 0 ? "pass" : pass === 0 ? "fail" : "partial";
}

export const GHERKIN_KEYWORDS = ["Given", "When", "Then", "And", "But"] as const;
