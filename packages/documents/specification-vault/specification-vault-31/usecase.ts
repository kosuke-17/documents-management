import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-31",
    title: "SpecificationとTestCaseの相互リンク",
    description:
      "SpecificationのdocumentIdとTestCaseのspecificationIdを使い、両アプリ間のリンクと逆引きを行う。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "開始",
        x: 0,
        y: 0,
        description: "仕様と受け入れ条件を往復する利用者",
      },
      {
        id: "n2",
        type: "screen",
        label: "操作",
        x: 1,
        y: 0,
        description: "対応する文書へのリンクを開く",
      },
      {
        id: "n3",
        type: "screen",
        label: "結果",
        x: 2,
        y: 0,
        description: "相手文書へ移動するか未作成を明示する",
      },
      {
        id: "n4",
        type: "end",
        label: "境界確認",
        x: 3,
        y: 0,
        description:
          "UIリンクは実装済みだがTestCase loaderは旧`testcases/*/*.ts`を読む一方、Specificationは`packages/documents`を読むため、移行後データでは逆引きが成立しない部分実装である。",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "開く" },
      { id: "e2", from: "n2", to: "n3", label: "実行" },
      { id: "e3", from: "n3", to: "n4", label: "確認" },
    ],
  },
];
