import {
  gherkinKeywordColor,
  inkColor,
  runStatusColor as runStatusColorMap,
  scenarioStatusColor as scenarioStatusColorMap,
  stepStatusColor,
} from "@specificationvault/design-system/semantic";
import type { RunStatus, ScenarioStatus, StepResult, StepStatus } from "./types";

/**
 * デザイントークン・意味の固定色は root の共有デザインシステム
 * (@specificationvault/design-system) を唯一の正とする。ここでは testcase-vault の
 * 型に合わせた薄いラッパーとして公開し、コンポーネントの import は変えない。
 */
export const colors = inkColor;

// Gherkin キーワードのハイライト色
export function kwColor(kw: string): string {
  return (gherkinKeywordColor as Record<string, string>)[kw] ?? "#A0A0AC";
}

// ステップ実行ステータスの色
export function statusColor(status: StepStatus): string {
  return (stepStatusColor as Record<string, string>)[status] ?? "#C4C4CC";
}

// テストケースの最終実行ステータスを表すバッジ／ドット色
export function runStatusColor(status: RunStatus | "none"): string {
  return (runStatusColorMap as Record<string, string>)[status];
}

// シナリオ単位ステータスのドット／ピル色
export function scenarioStatusColor(status: ScenarioStatus): string {
  return (scenarioStatusColorMap as Record<string, string>)[status];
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
