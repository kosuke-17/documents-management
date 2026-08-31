/**
 * ドメイン型は `@specificationvault/domain` が唯一の正。
 *
 * 以前はこのファイルが `TestCase` 等をアプリ独自に定義していたが、domain 側と
 * ほぼ同一の重複だった。定義は domain に一本化し、ここは import 経路を短く
 * 保つための再エクスポートと、**UI 状態に限った独自型**の置き場に徹する。
 */

import type { StepResult } from "@specificationvault/domain";

export type {
  DocumentId,
  Project,
  ProjectId,
  QueryParam,
  RunStatus,
  ScenarioResult,
  ScenarioStatus,
  StepResult,
  StepStatus,
  TestCase,
  TestRun,
} from "@specificationvault/domain";

/**
 * Gherkin プレビュー上のシナリオ1件の作業状態（ライブ）。
 * 保存対象ではない画面状態なので domain には置かない。
 */
export type ScenarioRun = {
  /** "sc-0", "sc-1" … パース順で安定 */
  id: string;
  /** "Scenario:" の後ろのテキスト */
  name: string;
  /** Scenario Outline 由来か */
  outline: boolean;
  /** 先頭の Background ステップ数 */
  bgCount: number;
  /** [...background, ...own] */
  steps: StepResult[];
};
