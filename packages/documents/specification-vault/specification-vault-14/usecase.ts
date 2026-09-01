import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specification-vault-14",
    title: "フローノード詳細閲覧",
    description: "フローノード詳細閲覧の主要経路と制約を確認する。",
    nodes: [
      {
        id: "start",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "フローノード詳細閲覧を開始する",
      },
      {
        id: "judge",
        type: "decision",
        label: "条件判定",
        x: 1,
        y: 0,
        description: "ノードクリックで選択し再クリックまたはキャンバスクリックで解除する",
      },
      {
        id: "primary",
        type: "screen",
        label: "主要経路",
        x: 2,
        y: 0,
        description: "種類・ラベル・説明を詳細パネルに表示する",
      },
      {
        id: "constraint",
        type: "error",
        label: "制約確認",
        x: 2,
        y: 1,
        description: "小画面では詳細パネルが非表示となる",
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
