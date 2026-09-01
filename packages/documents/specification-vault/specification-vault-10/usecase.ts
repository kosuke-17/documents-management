import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-10",
    title: "Markdown仕様本文閲覧",
    description:
      "仕様本文を読みやすい構造へ変換し、要件・表・コード・受け入れ条件を一画面で確認できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "Markdown本文",
        x: 0,
        y: 0,
        description: "Markdown仕様本文閲覧を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "section・block解析",
        x: 1,
        y: 0,
        description: "section・block解析を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "専用renderer",
        x: 2,
        y: 0,
        description: "専用rendererを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "閲覧UI",
        x: 3,
        y: 0,
        description: "Markdown仕様本文閲覧を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
