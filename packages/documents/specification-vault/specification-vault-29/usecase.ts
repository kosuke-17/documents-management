import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-29",
    title: "TestCaseモバイル一覧・詳細切替",
    description:
      "768px未満では一覧と詳細を同時表示せず、URL選択と戻る操作で単一ペインを切り替える。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "モバイル幅でテストケースを確認する利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "一覧からケースを選択して詳細を開く",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "狭い画面で一覧と詳細を往復する",
      },
      {
        id: "n4",
        type: "end",
        label: "境界確認",
        x: 3,
        y: 0,
        description: "判定は`window.innerWidth < 768`に固定され、SSR環境を対象にしない。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
