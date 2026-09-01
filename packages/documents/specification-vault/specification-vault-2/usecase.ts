import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-02",
    title: "文書ID・共通ドメイン契約",
    description:
      "SpecificationとTestCaseが同じ文書ID規則とドメイン型を使い、識別子の解釈差や型の重複を防ぐ。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "文書データ",
        x: 0,
        y: 0,
        description: "文書ID・共通ドメイン契約を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "domain契約",
        x: 1,
        y: 0,
        description: "domain契約を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "ID検証",
        x: 2,
        y: 0,
        description: "ID検証を処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "安全な参照",
        x: 3,
        y: 0,
        description: "文書ID・共通ドメイン契約を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
