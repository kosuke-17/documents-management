export const usecases = [
  {
    id: "uc1",
    title: "企画から検証までの成果物生成",
    description: "AIが一つの機能について成果物を生成・検証し、アプリで可視化する流れ",
    nodes: [
      { id: "n1", type: "start", label: "企画", x: 0, y: 0, description: "目的と要件を定義する" },
      {
        id: "n2",
        type: "screen",
        label: "設計",
        x: 1,
        y: 0,
        description: "実装単位と検証方針を決める",
      },
      {
        id: "n3",
        type: "screen",
        label: "実装",
        x: 2,
        y: 0,
        description: "承認済みのユニットを実装する",
      },
      {
        id: "n4",
        type: "end",
        label: "検証",
        x: 3,
        y: 0,
        description: "受入れ結果とtraceを記録する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "要件" },
      { id: "e2", from: "n2", to: "n3", label: "設計" },
      { id: "e3", from: "n3", to: "n4", label: "実装結果" },
    ],
  },
];
