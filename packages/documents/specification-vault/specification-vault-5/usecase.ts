import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-05",
    title: "バンドルからSpecification・Project索引生成",
    description:
      "読み込んだバンドルを画面用のSpecificationとProject索引へ正規化し、安定して検索・選択できるようにする。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "FeatureDocument",
        x: 0,
        y: 0,
        description: "バンドルからSpecification・Project索引生成を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "メタデータ抽出",
        x: 1,
        y: 0,
        description: "メタデータ抽出を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "Specification・Project",
        x: 2,
        y: 0,
        description: "Specification・Projectを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "索引公開",
        x: 3,
        y: 0,
        description: "バンドルからSpecification・Project索引生成を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
