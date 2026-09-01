import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-08",
    title: "タグ絞り込みファーストビュー",
    description: "未選択時のファーストビューからタグを選び、検索と組み合わせて対象仕様を絞り込む。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "Project概要",
        x: 0,
        y: 0,
        description: "タグ絞り込みファーストビューを開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "タグ選択",
        x: 1,
        y: 0,
        description: "タグ選択を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "検索とのAND",
        x: 2,
        y: 0,
        description: "検索とのANDを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "件数表示",
        x: 3,
        y: 0,
        description: "タグ絞り込みファーストビューを完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
