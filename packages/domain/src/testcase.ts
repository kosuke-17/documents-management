/**
 * TestCase — documentType が "TESTCASE" の Document。
 *
 * Gherkin 本文と実行履歴を持ち、`specificationId` で対応する Specification を指す。
 */

import type { DocumentBase, DocumentId } from "./document";

export type StepStatus = "pending" | "running" | "pass" | "fail" | "skip";
export type RunStatus = "pass" | "fail" | "partial";
/** シナリオ単位の表示ステータス（実行中・未実行も含む） */
export type ScenarioStatus = "pending" | "running" | "pass" | "fail" | "partial";

export type StepResult = {
  keyword: string; // Given / When / Then / And / But
  text: string;
  status: StepStatus;
  /** Background 由来のステップ（淡色＋タグ表示） */
  fromBackground?: boolean;
  error?: string;
};

/** 1シナリオの保存済み実行結果（履歴用） */
export type ScenarioResult = {
  id: string;
  name: string;
  outline?: boolean;
  /** 保存時点の pass | fail | partial ロールアップ */
  status: RunStatus;
  bgCount: number;
  stepResults: StepResult[];
};

export type TestRun = {
  id: string;
  runAt: string;
  overallStatus: RunStatus;
  /** 全シナリオ実行 / 単一シナリオ実行 */
  scope?: "all" | "scenario";
  /** 新しい正準フォーマット */
  scenarioResults?: ScenarioResult[];
  /** レガシー（旧フラット形式の互換用） */
  stepResults?: StepResult[];
};

export type TestCase = DocumentBase & {
  documentType: "TESTCASE";
  /** 任意: 対応する Specification の documentId（単一値）。例 "TAMUSITE-1" */
  specificationId?: DocumentId;
  /** Gherkin テキスト全文 */
  gherkin: string;
  createdAt?: string;
  updatedAt?: string;
  /** 過去の実行履歴 */
  runs: TestRun[];
  /** チェック済みシナリオの id（サイドバーの完了/実行中表示に連動） */
  checkedIds?: string[];
};
