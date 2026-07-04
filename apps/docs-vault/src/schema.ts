/**
 * specs/ ディレクトリ配下のファイルが準拠すべき型定義。
 *
 * YAML で表現した場合の対応イメージ:
 *
 * # product.ts
 * id: aurora
 * name: Aurora
 * description: ミニマルなBtoCアプリ
 * icon: "✦"
 * # デザイントークンは持たない（root の @specvault/design-system が唯一の正）
 * repo:                      # 省略可。ドリフト検知・コード参照解決に使う
 *   path: ~/aurora
 *   defaultBranch: main
 *
 * # {spec-id}.ts
 * title: 認証フロー設計書
 * category: 認証・セキュリティ
 * tags: [auth, UX, mobile]
 * status: approved          # approved | review | draft
 * updatedAt: "2026-06-20"
 * content: |
 *   # 認証フロー設計書
 *   ...
 * codeRefs:                 # 省略可。この Spec が参照するコード上のファイル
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

import type { NodeType, QueryParam, SpecStatus } from "./types";

export type SpecFileNode = {
  id: string;
  type: NodeType;
  label: string;
  x: number;
  y: number;
  description: string;
  imageUrl?: string;
  // 任意: この画面ノードに対応する URL（パス）。未指定の画面ノードは Spec の url が使われる
  url?: string;
};

export type SpecFileEdge = {
  id: string;
  from: string;
  to: string;
  label: string;
};

export type SpecFileUsecase = {
  id: string;
  title: string;
  description: string;
  nodes: SpecFileNode[];
  edges: SpecFileEdge[];
};

export type SpecFileCodeRef = {
  path: string;
  note?: string;
};

/** この Spec を最後にコードと突き合わせて正しさを確認した時点の情報。 */
export type SpecFileSource = {
  commit: string;
  verifiedAt: string;
};

export type SpecFile = {
  title: string;
  category: string;
  tags: string[];
  status: SpecStatus;
  updatedAt: string;
  content: string;
  usecases: SpecFileUsecase[];
  /** この Spec が参照するソースコード上のファイル（product.repo.path からの相対パス） */
  codeRefs?: SpecFileCodeRef[];
  source?: SpecFileSource;
  // 任意: 対応画面の URL（パス）とクエリパラメータ
  url?: string;
  queryParams?: QueryParam[];
};

export type ProductFile = {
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
