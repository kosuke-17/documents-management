import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-25",
    title: "シナリオ単位の手動確認",
    description: "利用者がGherkinシナリオを読み、個別またはFeature一括で手動確認済みに切り替える。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "受け入れ条件を確認する利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "シナリオのチェックを操作する",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "手動確認済み状態をプレビューへ反映する",
      },
      {
        id: "n4",
        type: "end",
        label: "完了",
        x: 3,
        y: 0,
        description:
          "これは自動テスト実行ではない。利用者のクリックにより全ステップを手動でpass扱いにする確認機能である。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
