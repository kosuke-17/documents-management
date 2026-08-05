/**
 * specifications/ ディレクトリ配下のファイルが準拠すべき型定義。
 *
 * YAML で表現した場合の対応イメージ:
 *
 * # project.ts
 * id: aurora
 * name: Aurora
 * description: ミニマルなBtoCアプリ
 * icon: "✦"
 * # デザイントークンは持たない（root の @specificationvault/design-system が唯一の正）
 * repo:                      # 省略可。ドリフト検知・コード参照解決に使う
 *   path: ~/aurora
 *   defaultBranch: main
 *
 * # {specification-id}.ts
 * title: 認証フロー設計書
 * category: 認証・セキュリティ
 * tags: [auth, UX, mobile]
 * status: approved          # approved | review | draft
 * updatedAt: "2026-06-20"
 * content: |
 *   # 認証フロー設計書
 *   ...
 * codeRefs:                 # 省略可。この Specification が参照するコード上のファイル
 *   - path: web/src/pages/AuthPage.tsx
 *     note: ログインフォーム本体
 * source:                   # 省略可。最後にコードと突き合わせて検証した時点
 *   commit: abc1234
 *   verifiedAt: "2026-07-03"
 * usecases:
 *   - id: uc1
 *     title: メールOTPログイン
 *     description: メールアドレスでの標準ログインフロー
 *     nodes:
 *       - id: n1
 *         type: start       # start | screen | decision | end | error
 *         label: アプリ起動
 *         x: 0
 *         y: 0
 *         description: ユーザーがアプリを起動する
 *         imageUrl: https://... (省略可)
 *     edges:
 *       - id: e1
 *         from: n1
 *         to: n2
 *         label: ""
 */

import type { DocumentId } from "@specificationvault/domain";
import type { FlowNodeType, QueryParam, SpecificationStatus } from "./types";

export type SpecificationFileNode = {
  id: string;
  type: FlowNodeType;
  label: string;
  x: number;
  y: number;
  description: string;
  imageUrl?: string;
  // 任意: この画面ノードに対応する URL（パス）。未指定の画面ノードは Specification の url が使われる
  url?: string;
};

export type SpecificationFileEdge = {
  id: string;
  from: string;
  to: string;
  label: string;
};

export type SpecificationFileUsecase = {
  id: string;
  title: string;
  description: string;
  nodes: SpecificationFileNode[];
  edges: SpecificationFileEdge[];
};

export type SpecificationFileCodeRef = {
  path: string;
  note?: string;
};

/** この Specification を最後にコードと突き合わせて正しさを確認した時点の情報。 */
export type SpecificationFileSource = {
  commit: string;
  verifiedAt: string;
};

export type SpecificationFile = {
  /**
   * `<PROJECT_KEY>-<連番>` 形式の一意識別子（例 "TAMUSITE-1"）。
   * 新規作成時は `node scripts/assign-document-ids.mjs --next <projectId>` で
   * 次の空き番号を取得する。documentType は specifications/ 配下にあることで
   * SPECIFICATION と決まるため、ファイル側には書かない。
   */
  documentId: DocumentId;
  title: string;
  category: string;
  tags: string[];
  status: SpecificationStatus;
  updatedAt: string;
  content: string;
  usecases: SpecificationFileUsecase[];
  /** この Specification が参照するソースコード上のファイル（project.repo.path からの相対パス） */
  codeRefs?: SpecificationFileCodeRef[];
  source?: SpecificationFileSource;
  // 任意: 対応画面の URL（パス）とクエリパラメータ
  url?: string;
  queryParams?: QueryParam[];
};

export type ProjectFile = {
  id: string;
  name: string;
  description: string;
  icon: string;
  /** ドリフト検知・コード参照解決の基準となるソースリポジトリの場所。 */
  repo?: {
    path: string;
    defaultBranch: string;
  };
};
