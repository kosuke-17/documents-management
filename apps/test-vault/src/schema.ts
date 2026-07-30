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
 * specId: aurora-auth-001        # 任意: 対応する Spec の id
 * tags: [auth, login, otp]
 * gherkin: |
 *   Feature: メールOTPログイン
 *   ...
 * runs: []                       # 省略可。初期実行履歴
 */

import type { QueryParam, RunStatus, StepResult } from "./types";

export type TestRunFile = {
  id: string;
  runAt: string;
  overallStatus: RunStatus;
  stepResults: StepResult[];
};

export type TestCaseFile = {
  title: string;
  specId?: string;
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
