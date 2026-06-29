import type { NodeType, SpecStatus } from "./types";

export const nodeTypes: Record<NodeType, { label: string }> = {
  start: { label: "開始" },
  screen: { label: "画面" },
  decision: { label: "分岐" },
  end: { label: "ゴール" },
  error: { label: "エラー" },
};

export const statuses: Record<SpecStatus, { label: string; color: string }> = {
  approved: { label: "承認済", color: "#22c55e" },
  review: { label: "レビュー中", color: "#f59e0b" },
  draft: { label: "下書き", color: "#94a3b8" },
};
