import type { Usecase } from "@specificationvault/domain";

export const usecases: Usecase[] = [
  {
    id: "specvault-04",
    title: "packages/documents文書バンドル読込",
    description:
      "packages/documentsの機能ディレクトリから主文書とUsecaseを発見し、機能単位のバンドルとして扱う。",
    nodes: [
      {
        id: "n1",
        type: "start",
        label: "packages/documents",
        x: 0,
        y: 0,
        description: "packages/documents文書バンドル読込を開始する",
      },
      {
        id: "n2",
        type: "screen",
        label: "glob読込",
        x: 1,
        y: 0,
        description: "glob読込を処理する",
      },
      {
        id: "n3",
        type: "screen",
        label: "FeatureDocument",
        x: 2,
        y: 0,
        description: "FeatureDocumentを処理する",
      },
      {
        id: "n4",
        type: "end",
        label: "欠落診断",
        x: 3,
        y: 0,
        description: "packages/documents文書バンドル読込を完了する",
      },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "次へ" },
      { id: "e2", from: "n2", to: "n3", label: "次へ" },
      { id: "e3", from: "n3", to: "n4", label: "成立" },
    ],
  },
];
