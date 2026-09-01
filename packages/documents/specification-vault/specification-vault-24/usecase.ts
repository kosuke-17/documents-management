import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-24",
    title: "テストケース内容のセッション編集",
    description:
      "タイトルとGherkinをブラウザセッション内で編集し、保存操作でライブ表示へ反映する。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "テストケースを補正する利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "タイトルまたはGherkinを編集して保存する",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "同じセッション内の表示へ変更を反映する",
      },
      {
        id: "n4",
        type: "end",
        label: "完了",
        x: 3,
        y: 0,
        description:
          "変更はReactメモリ内だけに保存され、再読込すると失われる。ファイルやサーバーへの永続化ではない。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
