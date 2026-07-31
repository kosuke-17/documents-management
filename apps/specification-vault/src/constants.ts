import { specificationStatusColor } from "@specificationvault/design-system/semantic";
import type { FlowNodeType, SpecificationStatus } from "./types";

export const nodeTypes: Record<FlowNodeType, { label: string }> = {
  start: { label: "開始" },
  screen: { label: "画面" },
  decision: { label: "分岐" },
  end: { label: "ゴール" },
  error: { label: "エラー" },
};

// ステータス色は root の共有デザインシステムを唯一の正とする
export const statuses: Record<SpecificationStatus, { label: string; color: string }> = {
  approved: { label: "承認済", color: specificationStatusColor.approved },
  review: { label: "レビュー中", color: specificationStatusColor.review },
  draft: { label: "下書き", color: specificationStatusColor.draft },
};
