/**
 * Specification — documentType が "SPECIFICATION" の Document。
 *
 * Markdown 本文（content）とフロー図（usecases）を持つ。
 */

import type { DocumentBase } from "./document";

export type SpecificationStatus = "approved" | "review" | "draft";

export type FlowNodeType = "start" | "screen" | "decision" | "end" | "error";

export type FlowNode = {
  id: string;
  type: FlowNodeType;
  label: string;
  /** グリッド座標の列番号（0 始まり） */
  x: number;
  /** グリッド座標の行番号（0 始まり） */
  y: number;
  description: string;
  imageUrl?: string;
  /** 任意: この画面ノードに対応する URL。未指定の画面ノードは Specification の url を継承する */
  url?: string;
};

export type FlowEdge = {
  id: string;
  from: string;
  to: string;
  label: string;
};

export type Usecase = {
  id: string;
  title: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
};

/** この Specification が参照するソースコード上のファイル（project.repo.path からの相対パス） */
export type CodeRef = {
  path: string;
  note?: string;
};

/** この Specification を最後にコードと突き合わせて正しさを確認した時点の情報。 */
export type SpecificationSource = {
  commit: string;
  verifiedAt: string;
};

export type Specification = DocumentBase & {
  documentType: "SPECIFICATION";
  /** 最終更新日（YYYY-MM-DD）。一覧の並び順に使うため必須。 */
  updatedAt: string;
  category: string;
  status: SpecificationStatus;
  /** Markdown 本文（Gherkin ブロックを含みうる） */
  content: string;
  usecases: Usecase[];
  codeRefs?: CodeRef[];
  source?: SpecificationSource;
};
