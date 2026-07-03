export type ProductId = "aurora" | "forge" | "lumis" | "okamu-agent" | "tamusite";
export type SpecStatus = "approved" | "review" | "draft";
export type NodeType = "start" | "screen" | "decision" | "end" | "error";

// デザイントークンはプロダクト単位ではなく、root の共有デザインシステム
// (@specvault/design-system) が唯一の正となる。Product はスペックの
// グルーピング情報（id / 表示名 / アイコン）のみを持つ。
export type Product = {
  id: ProductId;
  name: string;
  description: string;
  icon: string;
  repo?: {
    path: string;
    defaultBranch: string;
  };
};

export type FlowNode = {
  id: string;
  type: NodeType;
  label: string;
  x: number;
  y: number;
  description: string;
  imageUrl?: string;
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

export type CodeRef = {
  path: string;
  note?: string;
};

export type SpecSource = {
  commit: string;
  verifiedAt: string;
};

export type Spec = {
  id: string;
  productId: ProductId;
  title: string;
  category: string;
  tags: string[];
  updatedAt: string;
  status: SpecStatus;
  content: string;
  usecases: Usecase[];
  codeRefs?: CodeRef[];
  source?: SpecSource;
};
