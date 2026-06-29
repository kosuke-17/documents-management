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
 * tokens:
 *   bg: "#0A0A0F"
 *   ...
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

import type { NodeType, ProductTokens, SpecStatus } from "./types";

export type SpecFileNode = {
  id: string;
  type: NodeType;
  label: string;
  x: number;
  y: number;
  description: string;
  imageUrl?: string;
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

export type SpecFile = {
  title: string;
  category: string;
  tags: string[];
  status: SpecStatus;
  updatedAt: string;
  content: string;
  usecases: SpecFileUsecase[];
};

export type ProductFile = {
  id: string;
  name: string;
  description: string;
  icon: string;
  tokens: ProductTokens;
};
