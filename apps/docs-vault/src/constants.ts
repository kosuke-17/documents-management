import { specStatusColor } from "@specvault/design-system/semantic";
import type { NodeType, SpecStatus } from "./types";

export const nodeTypes: Record<NodeType, { label: string }> = {
  start: { label: "開始" },
  screen: { label: "画面" },
  decision: { label: "分岐" },
  end: { label: "ゴール" },
  error: { label: "エラー" },
};

// ステータス色は root の共有デザインシステムを唯一の正とする
export const statuses: Record<SpecStatus, { label: string; color: string }> = {
  approved: { label: "承認済", color: specStatusColor.approved },
  review: { label: "レビュー中", color: specStatusColor.review },
  draft: { label: "下書き", color: specStatusColor.draft },
};
