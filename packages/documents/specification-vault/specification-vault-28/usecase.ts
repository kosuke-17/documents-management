import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-28",
    title: "TestCaseキーボード操作",
    description: "入力中の誤作動を避けながら、タブ切替・新規作成・一覧選択をキーボードで操作する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "キーボード中心で確認する利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "ショートカットまたは上下キーを押す",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "目的のタブ・新規ケース・一覧項目へ移動する",
      },
      {
        id: "n4",
        type: "end",
        label: "境界確認",
        x: 3,
        y: 0,
        description:
          "ショートカットはwindow単位で処理し、入力中はEscape以外をアプリ操作へ流さない。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
