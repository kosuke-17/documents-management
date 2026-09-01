import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specification-vault-18",
    title: "Specificationオンボーディング",
    description: "Specificationオンボーディングの主要経路と制約を確認する。",
    nodes: [
      {
        id: "start",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "Specificationオンボーディングを開始する",
      },
      {
        id: "judge",
        type: "decision",
        label: "条件判定",
        x: 1,
        y: 0,
        description: "概要・プロジェクト・検索・一覧・設定を順に案内する",
      },
      {
        id: "primary",
        type: "screen",
        label: "主要経路",
        x: 2,
        y: 0,
        description: "data-tour属性で案内対象を特定する",
      },
      {
        id: "constraint",
        type: "error",
        label: "制約確認",
        x: 2,
        y: 1,
        description: "data-tour対象の変更や非表示で案内先を失う可能性がある",
      },
      { id: "end", type: "end", label: "確認完了", x: 3, y: 0, description: "利用結果を確認する" },
    ],
    edges: [
      { id: "e1", from: "start", to: "judge", label: "開始" },
      { id: "e2", from: "judge", to: "primary", label: "通常" },
      { id: "e3", from: "judge", to: "constraint", label: "制約" },
      { id: "e4", from: "primary", to: "end", label: "完了" },
      { id: "e5", from: "constraint", to: "end", label: "記録" },
    ],
  },
];
