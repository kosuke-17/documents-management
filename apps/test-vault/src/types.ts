import type { DocumentId } from "@specvault/domain";

export type StepStatus = "pending" | "running" | "pass" | "fail" | "skip";
export type RunStatus = "pass" | "fail" | "partial";
// シナリオ単位の表示ステータス（実行中・未実行も含む）
export type ScenarioStatus = "pending" | "running" | "pass" | "fail" | "partial";

export type StepResult = {
  keyword: string; // Given / When / Then / And / But
  text: string;
  status: StepStatus;
  fromBackground?: boolean; // Background 由来のステップ（淡色＋タグ表示）
  error?: string;
};

// 実行タブ上のシナリオ1件の作業状態（ライブ）
export type ScenarioRun = {
  id: string; // "sc-0", "sc-1" … パース順で安定
  name: string; // "Scenario:" の後ろのテキスト
  outline: boolean; // Scenario Outline 由来か
  bgCount: number; // 先頭の Background ステップ数
  steps: StepResult[]; // [...background, ...own]
};

// 1シナリオの保存済み実行結果（履歴用）
export type ScenarioResult = {
  id: string;
  name: string;
  outline?: boolean;
  status: RunStatus; // 保存時点の pass | fail | partial ロールアップ
  bgCount: number;
  stepResults: StepResult[];
};

export type TestRun = {
  id: string;
  runAt: string;
  overallStatus: RunStatus;
  scope?: "all" | "scenario"; // 全シナリオ実行 / 単一シナリオ実行
  scenarioResults?: ScenarioResult[]; // 新しい正準フォーマット
  stepResults?: StepResult[]; // レガシー（旧フラット形式の互換用）
};

export type Project = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
};

// 対応画面のクエリパラメータ1件（key・値/例・説明）
export type QueryParam = {
  key: string;
  value?: string;
  description?: string;
};

export type TestCase = {
  /** パス由来の旧 id（`<projectId>-<ファイル名>`）。URL 生成に使う。Phase 5 で廃止予定。 */
  id: string;
  /** `<PROJECT_KEY>-<連番>` 形式の正準キー（例 "TAMUSITE-15"） */
  documentId: DocumentId;
  documentType: "TESTCASE";
  projectId: string;
  specId?: string; // 任意: 対応する Spec の id
  title: string;
  tags: string[];
  gherkin: string; // Gherkin テキスト全文
  createdAt?: string;
  updatedAt?: string;
  runs: TestRun[]; // 過去の実行履歴
  checkedIds?: string[]; // チェック済みシナリオの id（サイドバーの完了/実行中表示に連動）
  // 任意: 対応画面の URL（パス）とクエリパラメータ
  url?: string;
  queryParams?: QueryParam[];
};
