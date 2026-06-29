export type ProductId = "aurora" | "forge" | "lumis" | "okamu-agent" | "tamusite";
export type SpecStatus = "approved" | "review" | "draft";
export type NodeType = "start" | "screen" | "decision" | "end" | "error";

export type ProductTokens = {
  bg: string;
  bgSurface: string;
  bgCard: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentText: string;
  text: string;
  textMuted: string;
  textDim: string;
  radius: string;
  radiusSm: string;
  fontDisplay: string;
  fontMono: string;
  tagBg: string;
  tagText: string;
  shadow: string;
  nodeStart: string;
  nodeEnd: string;
  nodeError: string;
};

export type Product = {
  id: ProductId;
  name: string;
  description: string;
  icon: string;
  tokens: ProductTokens;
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
};
