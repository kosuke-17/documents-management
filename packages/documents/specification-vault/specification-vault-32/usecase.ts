import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-32",
    title: "文書整合性・障害可視化",
    description:
      "文書バンドルの欠落・ID不整合・投影欠落を検出し、利用者が機能単位で障害を確認できる状態を目指す。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "文書品質を管理する実装・運用担当者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "文書検証を実行してアプリで障害を確認する",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "不整合のある機能と原因を特定する",
      },
      {
        id: "n4",
        type: "end",
        label: "境界確認",
        x: 3,
        y: 0,
        description:
          "Draft。現行validatorは4正本・数値suffix・既存工程MarkdownのMermaidしか確認せず、12成果物・trace・ID一致を検証しない。errorsもUI未表示で要件未達である。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
