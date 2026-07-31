/**
 * Document — このリポジトリが扱うドキュメントのコア抽象。
 *
 * 具体は documentType で判別する:
 * - SPECIFICATION … 仕様書（specification-vault が表示する）
 * - TESTCASE      … テストケース（testcase-vault が表示する）
 *
 * 「spec」「test」「docs」はアプリの名前であってドメインの名前ではないため、
 * ドメイン語彙としては Document / Specification / TestCase を使う。
 */

import type { ProjectId } from "./project";

export type DocumentType = "SPECIFICATION" | "TESTCASE";

/** `<PROJECT_KEY>-<連番>` 形式の一意識別子。例 "TAMUSITE-1" */
export type DocumentId = string;

/** 対応画面のクエリパラメータ1件（key・値/例・説明） */
export type QueryParam = {
  key: string;
  value?: string;
  description?: string;
};

/**
 * documentType を問わず全ドキュメントが持つフィールド。
 *
 * `updatedAt` はここに置かない。Specification は必須（一覧を更新日で並べる）だが
 * TestCase は任意（更新日を持たない実データがある）で、要求水準が型ごとに異なるため。
 */
export type DocumentBase = {
  documentId: DocumentId;
  documentType: DocumentType;
  projectId: ProjectId;
  title: string;
  tags: string[];
  /** 任意: 対応画面の URL（パス）とクエリパラメータ */
  url?: string;
  queryParams?: QueryParam[];
};
