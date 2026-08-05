/**
 * testcases/ ディレクトリ配下のファイルが準拠すべき型定義。
 *
 * YAML で表現した場合の対応イメージ:
 *
 * # project.ts
 * id: aurora
 * name: Aurora
 *
 * # {testcase-id}.ts
 * title: メールOTPログイン
 * specificationId: AURORA-1      # 任意: 対応する Specification の documentId
 * tags: [auth, login, otp]
 * gherkin: |
 *   Feature: メールOTPログイン
 *   ...
 * runs: []                       # 省略可。初期実行履歴
 */

import type { DocumentId } from "@specificationvault/domain";
import type { QueryParam, RunStatus, StepResult } from "./types";

export type TestRunFile = {
  id: string;
  runAt: string;
  overallStatus: RunStatus;
  stepResults: StepResult[];
};

export type TestCaseFile = {
  /**
   * `<PROJECT_KEY>-<連番>` 形式の一意識別子（例 "TAMUSITE-15"）。
   * 新規作成時は `node scripts/assign-document-ids.mjs --next <projectId>` で
   * 次の空き番号を取得する。documentType は testcases/ 配下にあることで
   * TESTCASE と決まるため、ファイル側には書かない。
   */
  documentId: DocumentId;
  title: string;
  /** 任意: 対応する SPECIFICATION の documentId（例 "TAMUSITE-1"）。単一値。 */
  specificationId?: DocumentId;
  tags: string[];
  gherkin: string;
  createdAt?: string;
  updatedAt?: string;
  runs?: TestRunFile[];
  // 任意: 対応画面の URL（パス）とクエリパラメータ
  url?: string;
  queryParams?: QueryParam[];
};

export type ProjectFile = {
  id: string;
  name: string;
  description?: string;
  icon?: string;
};
